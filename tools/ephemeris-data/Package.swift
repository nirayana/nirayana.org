// swift-tools-version: 6.0
// SPDX-License-Identifier: MIT
// Generates the visualiser's daily position tables from the released library.
// Set NIRAYANA_PATH to a local checkout (its folder must be named "nirayana");
// otherwise the published 1.1.2 release is used.
import Foundation
import PackageDescription

let localCheckout = ProcessInfo.processInfo.environment["NIRAYANA_PATH"]
let nirayana: Package.Dependency = localCheckout.map { .package(path: $0) }
    ?? .package(url: "https://github.com/nirayana/nirayana.git", exact: "1.1.2")

let package = Package(
    name: "EphemerisData",
    platforms: [.macOS(.v14)],
    dependencies: [nirayana],
    targets: [
        .executableTarget(name: "ephemeris-data",
                          dependencies: [.product(name: "Nirayana", package: "nirayana")]),
    ],
    swiftLanguageModes: [.v6]
)
