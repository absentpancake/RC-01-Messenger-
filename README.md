## v0.11 diagnostic patch
Both devices must update. Acoustic uses alternating 16-tone banks, 120 ms slots, and separate handshake progress. Camera controls appear in header and Messages. QR camera starts before decoder loading. Physical tests pending.

# RC-01 Messenger — experimental v0.5

Upload these files to a GitHub repository root. In Settings > Pages select Deploy from a branch, main, / (root). Open the published HTTPS URL on both phones. Safari Share > Add to Home Screen is optional. No backend. Initial load needs internet; service worker caches the app.

## Trial
1. Set distinct lowercase usernames on both phones. Generate public keys and exchange them in person using copy/paste. Add each other under Friends, with the exact username and public key. Keys must be verified through a trusted channel; username alone does not authenticate a person.
2. Set both devices to audible mode. Start listening on the receiver. Keep both awake, close together (start at 30 cm), moderate volume. Send a short message. Do not talk or transmit simultaneously. Try quiet mode only after audible works.
3. Signal lab shows actual microphone spectrum and peak frequency, not calibrated sound pressure or SNR. Test tones are brief. Stop if uncomfortable.

## Limits
Experimental 16-tone acoustic modem, 120 ms per nibble (~33 raw bits/s); packets have JSON overhead, CRC-16 and no forward error correction or ACK. Even short encrypted messages may take a minute or more. No measured delivery reliability; phone testing required. A sent status means local playback finished, not delivery. No background listening guarantee. Safari audio routing and processing may affect decoding. No Bluetooth, radio, LoRa or IR transport implemented. No emergency reliance.

Encryption uses Web Crypto P-256 ECDH, HKDF-SHA256 and AES-256-GCM with random 96-bit IV and authenticated addressing. Static keys provide no forward secrecy. Private keys and message history are stored unencrypted in local browser storage; clearing site data loses them. This is not an audited secure messenger. Open mode is explicit; both ends must allow open messages to receive them. Do not use for sensitive communications. No cloud sync. 

## v0.2
Profiles, settings, contacts, groups and history persist on the same browser origin. Group creation requires two friends; all members must add and verify each other’s public keys to reply. Group metadata is authenticated but visible in packet headers. Each recipient receives a separate encrypted packet, so transmission time grows with group size. No automatic delivery confirmation. Both phones must match the selected custom band or preset. Frequency test selector is independent of the messaging band. Upload all four files over v0.1, refresh twice if needed.

## v0.4 optical trial
Select the same transport on both devices. Start camera receiver on the receiving phone, align the center square with the sender's screen or LED, and adjust the threshold using live RGB readings. For screen transmission increase brightness manually. Screen pulse and torch use rising-edge interval coding; color uses red/green with black separators. Torch requires browser camera-track torch support and may not work on iOS. Stop button cancels; keep both screens awake. Avoid flashing toward eyes, drivers or people sensitive to flashing lights. Very slow: roughly 3–6 seconds per byte, so encrypted packets can take many minutes. No delivery acknowledgment. Physical testing required. Existing local storage keys retained.


Version 0.4: TX progress across all group packets; RX progress per packet after header; separate add/edit friend form; saved test tone duration and stop button. TX completion does not confirm delivery. Device testing required.

Version 0.5: running scrollable conversation log, date separators, outgoing right and incoming left, automatic scroll to latest message. Existing local data retained.

## v0.6 animated QR trial
Upload all five files. Choose Animated QR on both phones, start QR receiver while online once (Safari may need the pinned jsQR CDN decoder; service worker attempts to cache it), then send. Receiver collects numbered fragments out of order and closes camera after accepted message. Sender presses Receiver finished only after visual confirmation. Group sends repeat separately per recipient. Existing acoustic speed unchanged. Physical tests pending. QR encoder bundled from qrcode-terminal (MIT, Kazuhiko Arase).

## v0.7 experimental optical modes
- Matrix: 8/16/32 square data cells, 2/4/8 colors, 1–8 fps. 8×8 monochrome has insufficient room for headers. Match settings on both phones. Align the entire square including reference strip with the adjustable yellow camera guide; keep phones parallel. CRC per frame, numbered fragments, repeated loops, existing packet CRC and message authentication. No automatic perspective correction. Stop sender manually after receiver confirms.
- Flashlight four intervals: 240/400/560/720 ms nominal rising-edge intervals, two bits per interval. Tap mode: two groups of 1–4 pulses encode four bits; may be slower. Match modes and threshold. Browser torch support and timing are device dependent.
- Existing acoustic, QR and legacy optical modes remain. Existing JSON packet format, message limits, encryption and per-recipient group sending remain unchanged. File transfer, fountain coding, optical alphabet, visual tap screen and compact binary protocol are not included yet. No physical-device validation.
- Avoid pointing flashing light toward eyes, drivers or photosensitive people.

## v0.8 QuadColor
Select Screen · QuadColor on both devices. Start receiver, align square, send at 2 patterns/sec. Four RGB/black/white quadrants encode one byte per pattern, alternating banks of 256; 624 starts and 623 ends. Existing packet header contains length and CRC. Receiver restarts on next loop if a pattern is missed. Live color swatches show recognition. Existing encrypted JSON envelope retained; no new direct-character dictionary or compact protocol. Manual alignment and fixed color thresholds are experimental. No intentional separator flashes; changing colors can still cause flicker. Avoid use around photosensitive people or drivers. Physical testing required.

## v0.9 dictionary compression trial
Both devices should update. Shared codec runs before all nine existing transports. Encrypted messages authenticate codec identifier in AES-GCM associated data. Open messages use compressed base64 only if estimated JSON body savings justify it. Raw legacy messages remain readable. Dictionary v1 is immutable for interoperability. Source: locally installed TextBlob 0.19.0 spelling frequency data, MIT distribution; see DICTIONARY-LICENSE.txt for attribution and upstream caveat. FrequencyWords download unavailable in build environment. 10,000 ranked words plus 18 original phrases. Compression lab and compose preview show payload-only savings, not wire time. Existing JSON/base64 envelope and physical transport timing unchanged. No physical device testing performed. Update all files together; QR decoder still requires initial online loading where not cached.

## v0.10 experimental transport update
Four selectable media: acoustic, QuadColor, QR, flashlight (four intervals). Start Receiver dispatches to the selected medium. Acoustic uses five fixed frequency bands, 95 ms slots, addressed PING/READY, 48-byte chunks, missing-chunk requests and complete receipt response. Both phones must run v0.10 and match the band. Control responses are CRC checked but not cryptographically authenticated; do not treat them as proof of identity. Compact binary envelope for individual messages, legacy JSON for groups. Optical confirmation remains manual. Browser torch and QR decoder limitations remain. Physical testing required. Prior dictionary licensing caveat remains.

## v0.12
Stop-and-wait acoustic chunk ACK, longer turnaround, post-TX decoder reset; direct unencrypted letter tap code. QR camera remains active if decoder fails. Physical testing pending; dual tone and bundled QR decoder deferred.

## v0.13 diagnostic field trial
Hardware Lab: independently test camera, rear LED, static QR and QuadColor display. Screen tap code is an explicit unencrypted fallback. Acoustic chunks reduced to 12 bytes; existing modulation and ACK protocol retained. Both devices must update. QR decoder still needs initial internet access unless native BarcodeDetector supports QR. Hardware functionality is not verified on physical devices. Dual-tone modem, adaptive speed, offline QR decoder and full optical recovery remain deferred. Dictionary upstream licensing caveat remains.
