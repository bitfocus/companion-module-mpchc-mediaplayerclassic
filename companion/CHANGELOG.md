# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep sending the same commands.

### Added

- Commands that were missing: Close, Options, Next AR Preset, DVD Menu Leave, Boss key, Zoom Auto Fit and Volume boost Max.
- The connection checks that the player answers, and tries again every 30 seconds.
- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- The module is now called MPC-HC: Media Player Classic. Existing connections move over to it.
- The ready-made buttons are grouped by subject.

### Fixed

- 44 commands had the wrong name, such as Next, Next Audio and Volume boost increase. The names now match what the player does. If an existing button does something else than its text says, choose the action again.

## [1.0.1]

- Last release for Companion 2.
