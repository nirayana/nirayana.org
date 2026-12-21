// SPDX-License-Identifier: MIT
// Usage: ephemeris-data <kernel.bsp> <output-dir>
//
// Writes one binary table per decade, 1900-2099, sampled daily at 00:00 UT1:
// for each day, eight sidereal longitudes (Lahiri, J2000 compatibility fit,
// mean-equinox convention) as UInt16 hundredths of a degree, then the
// ayanamsa as UInt16 ten-thousandths of a degree above 20. Little-endian.
// Also writes index.json describing the layout and sample.json with
// full-precision values for the code examples on the site.
import Foundation
import Nirayana

let arguments = CommandLine.arguments
guard arguments.count == 3 else {
    FileHandle.standardError.write(Data("usage: ephemeris-data <kernel.bsp> <output-dir>\n".utf8))
    exit(2)
}
let kernelURL = URL(fileURLWithPath: arguments[1])
let output = URL(fileURLWithPath: arguments[2], isDirectory: true)
try FileManager.default.createDirectory(at: output, withIntermediateDirectories: true)

let eph = try Ephemeris(url: kernelURL)
let lahiri = try Ayanamsa(.lahiri, anchorMode: .referenceJ2000)
let zodiac = Zodiac.sidereal(lahiri)
let bodies: [Body] = [.sun, .moon, .mars, .mercury, .jupiter, .venus, .saturn, .meanNode]

func centidegrees(_ value: Double) -> UInt16 {
    var v = value.truncatingRemainder(dividingBy: 360)
    if v < 0 { v += 360 }
    return UInt16(Int((v * 100).rounded()) % 36000)
}

var chunks: [[String: Any]] = []
for year in stride(from: 1900, to: 2100, by: 10) {
    let first = try CalendarDate(year: year, month: 1, day: 1).toJulianDate().dayNumber
    let end = try CalendarDate(year: year + 10, month: 1, day: 1).toJulianDate().dayNumber
    var bytes = [UInt8]()
    bytes.reserveCapacity((end - first) * (bodies.count + 1) * 2)
    for day in first..<end {
        let t = try Instant(ut: JulianDate(dayNumber: day, hour: 0))
        let positions = try eph.positions(bodies, at: t, zodiac: zodiac)
        var words = positions.map { centidegrees($0.longitude) }
        let ayanamsa = eph.ayanamsa(lahiri, at: t)
        words.append(UInt16(((ayanamsa - 20) * 10000).rounded()))
        for word in words {
            bytes.append(UInt8(word & 0xff))
            bytes.append(UInt8(word >> 8))
        }
    }
    let name = "d\(year).bin"
    try Data(bytes).write(to: output.appendingPathComponent(name))
    chunks.append(["year": year, "file": name, "jd0": Double(first) - 0.5, "days": end - first])
    print("wrote \(name): \(end - first) days")
}

let index: [String: Any] = [
    "format": 1,
    "library": "Nirayana 1.1.2",
    "kernel": "JPL DE440 (de440.bsp)",
    "sampling": "daily at 00:00 UT1",
    "zodiac": "sidereal; mean-equinox longitude minus ayanamsa",
    "ayanamsa": lahiri.provenance,
    "bodies": bodies.map(\.rawValue),
    "longitude_scale": 100,
    "ayanamsa_offset": 20,
    "ayanamsa_scale": 10000,
    "chunks": chunks,
]
try JSONSerialization.data(withJSONObject: index, options: [.prettyPrinted, .sortedKeys])
    .write(to: output.appendingPathComponent("index.json"))

// Full-precision example: the scheduled release moment, 25 Dec 2026 18:00 UT.
let release = try Instant(year: 2026, month: 12, day: 25, hour: 18)
let moon = try eph.position(.moon, at: release, zodiac: zodiac)
let sample: [String: Any] = [
    "instant": "2026-12-25 18:00 UT1",
    "jd_ut": release.ut.value,
    "moon_sidereal_longitude": moon.longitude,
    "moon_latitude": moon.latitude,
    "moon_longitude_speed": moon.longitudeSpeed,
    "ayanamsa": eph.ayanamsa(lahiri, at: release),
]
try JSONSerialization.data(withJSONObject: sample, options: [.prettyPrinted, .sortedKeys])
    .write(to: output.appendingPathComponent("sample.json"))
print("moon at release:", moon.longitude)
