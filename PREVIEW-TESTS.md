# RC-01 v0.17 engineering preview
Full repository snapshot with original advanced transports retained. Not a validated release.

Simple mode adds custom QWERTY, numeric rows, short/long burst framing, five sync groups, sender/recipient lengths, message length, CRC16, repeat and duplicate suppression. Select the same burst duration on both devices. Simple sound uses 2000 Hz; Simple flashlight uses rear torch and the existing manual brightness threshold. Three complete loops maximum; no automatic ACK or remote HOLD yet. Local pause restarts a full frame. Optical camera and audio reception require physical validation. Advanced mode retains v0.16 behavior, including existing acoustic ACK delays; selective batch retransmission not yet implemented. QR still relies on existing browser decoder availability. No radio changes.

Benchmark preset and ten simulated parser tests, JSON export/import and basic browser print of both reports. Not automated ten physical transmissions; detailed hardware event capture, automatic speed calibration and report summary remain incomplete. Reports are held in memory until exported. Original profile/history storage retained; Simple messages are unencrypted and names must be representable as uppercase ASCII letters/digits/spaces. Simple protocol is incompatible with v0.16. Both devices need the same version.

Node tests passed: ten complete/late/interrupted/duplicate frame cases, corruption rejection, synthetic timed pulse roundtrip. At 100 ms the benchmark frame is approximately 140 seconds before repeat; this does not meet speed goals. Do not use for operational or emergency communications. No physical device or browser runtime test performed.

## 0.17.1
Composer keyboard moved directly below text field. Both acoustic receiver buttons now route to the selected protocol; Simple receiver uses audio clock, tone purity and hysteresis with live meter. Synthetic pulse decoding passed at 50, 100, 150 and 200 ms. Physical testing outstanding.

0.17.2: Removed duplicate receiver control and competing Simple label refresh. Syntax checks passed; physical device testing pending.
