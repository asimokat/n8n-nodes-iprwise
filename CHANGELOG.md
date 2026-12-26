# Changelog

## 1.2.0

First release on npm.

- All 36 IPRwise tools are now separate operations with their own fields, in 14 resources.
- Fixed: the arguments typed for the 36-tool bridge were never sent, so every tool ran without them.
- Fixed: terms for the Nice 2027 check are separated by semicolons or line breaks. The old field asked for commas, so a list was checked as a single term and not found.
- Fixed: the credential test accepted any key. It now calls an endpoint that needs a valid key.
- Changed: errors show the reason given by IPRwise instead of a general status text.
- Changed: releases are built and published by GitHub Actions with npm provenance.

## 1.1.0

- Madrid refusal periods follow the rule of the refusing office.
- New operations: refusal response pack and invoice audit.

## 1.0.0

First version on GitHub.
