> English machine translation for review · Co-author OpenAI Codex · [German source](../../neuheiten/N-03-uebergabe-qr-passkey.md)

# N-03 Transfer with QR code without personal data and passkey confirmation in the browser

Part of the conveyor kit ([Overview](README.md)). Plan 1.0.14, 9.12.2026. Deepening: [Ch. 09](../docs/09-lieferung.md), [Kap. 41](../docs/41-architektur-sicherheit-pruefung.md).

## 1. Executive Summary

Small dealers with their own delivery need a proof of delivery, but do not have their own delivery app and no scanners. PPC sticks a QR code to each package, which **only a random, revocable address** contains no names, no address, no content. If you scan him with a normal cell phone camera, you won't see anything personal without registration. Der **Country** looks for registration with its **Passkey** the handover; **Country** can scan the same code itself and receive it with **Page 3** Confirm Passkey. Each confirmation is a cryptographic signature about the displayed data and ends up in the unchangeable journal (N-02).

## 2. Problem

- Classic delivery documents are signatures on paper or on the device of a parcel service; small dealers do not have either.
- QR codes and labels with personal data are a data protection problem ([EU GDPR] Art. 5 and 25: Data minimisation, data protection through technology design).
- Deliverers apps cost development for two platforms and sharing in app stores.

## 3. State of the art

- **Passkeys** (WebAuthn [T-06]) are available in all popular browsers and create a signature via a server-specific challenge.
- Package services provide receipts in their own apps and devices; these are not open source and cannot be used for the delivery of small retailers.
- **According to our research of 9.12.2026** (sought: open source solutions for delivery documents without app, with data-free QR code, passkey confirmation by delivery agent **or** Recipient and entry in a hash journal) is us **none** This is a solution known.

## 4. Solution

1. **Label:** QR with `konto.ppcshop.online/p/<zufällige ID>`; Name and address are printed only on the shipping label.
2. **Three Views** Depending on the permission: unknown (PPC contact only), delivery (transfer), recipient (receipt, return).
3. **Confirmation** via WebAuthn: the challenge is to have the hash of the displayed data (positions, serial numbers, time); to store it with delivery ID, location and time; to have journal event over.
4. **Single transfer code** additional, ID revocable.
5. **Without readable code:** same process in the customer account.
6. **Return** with the same code (receiver scans the label on the back packet).

## 5. What's new about it

1. **Data-free** Code on the package, the meaning of which only arises from the registration.
2. **Optional delivery or consignee** confirm with your own passkey; no device of the delivery device necessary.
3. Transfer Signature **about the hash of the data displayed** and entry in the Hash Journal.
4. All in **Browser**, no app, no own certification body.

## 6. Benefits

Less dispute about delivery, no data leak on the package, no app costs. Transferable to craftsmen, pharmacy messenger services, associations and any organization that hands over goods.

## 7. Level of maturity and work packages

TRL today **2**Objective **7** [T-30].

| Work package | Effort | Decrease |
|---|---|---|
| Package page, QR label, sign page | Week 10 of the plan | CUS scenarios |
| Delivery page with passkey, location, Wake Lock | Week 17 | Delivery in real tour |

## 8. Risks and limits

Passkeys on foreign mobile phones (receiver without account) are not possible; then signature on the delivery device. The company is based in the city of St. Petersburg. Consent ([AT-ARBVG] §§ 96, 96a; [AT-AVRAG] § 10).

## 9. Openness

Apache 2.0; the pages only use open web standards.

## 10. References

Chapter [09](../docs/09-lieferung.md), [41](../docs/41-architektur-sicherheit-pruefung.md), [47](../docs/47-ablaeufe-rueckfaelle.md) (A-15, A-16). Sources: [EU GDPR], [AT-ARBVG], [AT-AVRAG], [T-06].
