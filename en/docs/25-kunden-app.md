> English machine translation for review · Co-author OpenAI Codex · [German source](../../docs/25-kunden-app.md)

# 25 PPC app for iPhone and Android (responsive to later)

**Default (7.12.2026): All mobile apps are moved to later.** To start there is only the website. The delivery runs as a simple web page in the browser, as well as everything behind the QR codes ([09]](09-lieferung.md)). The weeks 17 to 20 of the app are not included in the schedule; the app is built only after start 5 and only if necessary ([17]](17-umsetzungsplan.md)). This chapter remains as **ready planning for later** The The role of delivery provider no longer comes into the app (O-53 repealed). The installable Web app for Windows and Mac (O-51) remains because it is not a mobile app.

Original default (6.12.2026): The shop gets a **native customer app for iPhone and Android**.

## Contents of the later app package (8.12.2026)

According to Wolfgang Preier, the app package also includes: **signed MCP ordering interface for companies** (O-31), the regular store entry (O-52) and the **Mac mini** for the iOS simulator (O-57).

## Purpose

The app is a second access to the same shop. It uses the same interfaces as the website (`konto.ppcshop.online`) and has: **No business logic of its own** and **No local business data**. Prices, taxes, availability and legal texts always come from the server.

| Sector | Contents |
|---|---|
| Catalogue | Search, filter, product and package pages with images, 3D view (AR Quick Look on iPhone, Scene Viewer on Android), delivery forecast, discount per payment type |
| Shopping cart and checkout | as on the Web: Mandatory information, "Order payment obligations", payment methods and limit according to [53](53-vertriebsphasen.md) |
| Account | Orders, receipts (PDF), contracts, devices with serial numbers, tickets, mandates, settings, newsletters and alerts |
| Equipment | Scan serial number or barcode with camera: assign device, find accessories and compatible parts, create ticket to exactly this device |
| Notifications | Push only with consent: delivery status, delivery today, price and availability alert, payment reminder; each type can be deactivated individually |
| Transfer | The recipient can also open and sign the QR code of the delivery with the app ([09]](09-lieferung.md)) |
| Revocation | "Revoking contract is available in the app as well as on the web ([10]](10-rueckgaben-guthaben.md)) |
| Notification | **Passkey** (Face ID, Touch ID, fingerprint); same passkeys as on the web |

**Roll delivery device (0.5.3 to 1.0.1, with 1.0.2 omitted):** ~~This same app includes the delivery functions: delivery ID with device key, tours, scan of the package label, transfer, parking, password safe for access, time recording with GPS and location message every 5 minutes during the journey ([09]](09-lieferung.md)). Which functions are visible depends on the login. For the background location, the app needs the permission "Location always" or on Android a foreground service with a hint; Apple and Google check the justification when submitting.~~ The delivery now runs in the browser ([09](09-lieferung.md)).

**Role customer, new:** Scan and confirm receipt, return package, live tracking with alarms ("15 minutes before the package is home").

**Regular store entry (O-52, 6.12.2026):** The app is offered in both stores as normal. **You can't order without an account**, otherwise everything works: catalog, search, package pages, delivery forecast, tracking with code, revocation, contact. Order, cashier and account require registration with Passkey.

Not in the app: admin functions, completion of software subscriptions and hosting (see "Store Rules").

## Technology

The default is "native". There are four useful ways:

| Variant | Surface | Common code | Evaluation |
|---|---|---|---|
| **A: SwiftUI and Jetpack Comose with common Rust core** | Real native per platform | Rust Library (`ppc-app-kern`) for API client, data models, checks and cryptography, integrated via UniFFI | fits the Rust stack; two small surfaces; new languages Swift and Kotlin only for the surface |
| B: SwiftUI and Jetpack Comose without common core | Real Native | none | double effort on each change |
| C: Kotlin Multiplatform with Comose Multiplatform | common, on iOS not quite native | Kotlin | new main language next to Rust and C# |
| D: .NET MAUI | common, native controls | C# like the admin app | one language less; iOS interface less "Apple-typical", dependence on MAUI updates |

**Recommendation: A.** Business logic remains on the server, the Rust core keeps the two surfaces thin, and both apps feel right on their platform.

**Decided 6.12.2026 (O-50): SwiftUI and Jetpack Comose as proposed.** Both surfaces only hang over API or API. MCP at the shop and are therefore always interchangeable.

| Subject | Definition |
|---|---|
| Minimum versions | iOS 17, Android 10 (API 29); Passkeys über AuthenticationServices bzw. Credential Manager |
| Connection | only `konto.ppcshop.online` and `medien.ppcshop.online`, TLS 1.3; on iOS with X25519MLKEM768 as soon as the system offers it (according to Apple iOS 26 is already trading it for URLSession); on Android depending on TLS library [to be checked in week 17] |
| Linking to the domain | `apple-app-site-association` and `assetlinks.json` under `konto.ppcshop.online/.well-known/` (for passkeys and links in mails) |
| Local data | The number of the meetings is the number of meetings. Keystore, image cache; no orders, no receipts permanently on the device |
| Net | Note "no connection", no offline operation |
| Push | Apple Push Notification Service or Apple Push Notification Service. Firebase Cloud Messaging; content without personal data ("your order is on the move"), details only after opening in the app |
| Tracking | none; no analysis SDKs, no advertising ID |
| Construction | Xcode Cloud or Mac for iOS, Gradle for Android; Rust cores for both targets from the same workspace |
| Source | Open source like the rest of the shop |

## Store rules

| Point | Meaning for PPC |
|---|---|
| Costs | Apple Developer Program 99 US-$ per year; Google Play once 25 US-$ |
| Account as a company | Apple requires a D-U-N-S number for corporate accounts; as a single company, an account is also named, then it says "Wolfgang Preier" as a provider in the store. Google requires a closed test with at least 12 testers for 14 days before publishing new private accounts; company accounts do not. Recommendation: both create as an organization (V-17). |
| Pay | Physical goods and services outside the app may be paid by your own payment methods (Apple policy 3.1.3(e)); before app release store requirements for the routes out [53](53-vertriebsphasen.md) Check |
| Software subscriptions and digital services | For digital content used in the app, Apple requires in-app purchase. PPC software and hosting are used outside the app. To avoid any risk during the review, the app only displays contracts; they are concluded on the web (checking the rules with V-17). |
| Data protection information | "App Privacy" at Apple and "Data safety" at Google must conform to the privacy policy ([22]](22-datenschutz.md)) |
| Test | every version is running through the Apple and Google testing; time in the plan |

## Law and security

1. The app is a distance selling way like the website: all mandatory information, order button and revocation button are the same (FAGG, [24]](24-rechtstexte.md)).
2. Legal notice and data protection declaration are linked in the app and in the store entry.
3. **Cyber Resilience Act:** The app is a product with digital elements. Reporting obligation for exploited vulnerabilities from 11.9.2026, full obligations from 11.12.2027 ([14]](14-sicherheit-pqc.md)).
4. Accessibility: as in the Web WCAG 2.2 AA as a voluntary target; system font sizes, VoiceOver and TalkBack.
5. Every order from the app carries the channel in the journal `app-ios` ==References== `app-android`.

## Windows and Mac: own app or only website?

| Variant | Benefits | Disadvantages |
|---|---|---|
| **1: Website only** | nothing to install, passkeys in all current browsers, no store check, no code signature | no notifications outside the browser |
| **2: Website as installable web app (PWA)** | Icon in the Start menu or. Dock (Edge and Chrome on Windows, Safari from macOS 14), own window, Web push with consent; same code as the website | a small web manifest and a service worker without offline data |
| ==References====External links== WPF, SwiftUI for macOS) | full system integration | two additional surfaces, code signature and notarization, own update path, CRA requirements for two other products |
| 4: Cross-platform (Tauri or .NET MAUI) | a code for Windows and Mac | in the core a website in the window, so hardly any added value compared to variant 2 |

**Recommendation: Variant 2.** 90% of customers are companies that order in the browser at the workplace; many company PCs do not allow the installation of foreign programs. The installable Web app costs a few days and keeps on "only online, no local data". A native desktop app is only worth it when corporate customers need a connection to their procurement (e.g. B. OCI punchout, see Review section 11). **Decide 6.12.2026 (O-51): Windows and Mac get the installable Web app.**

## Efforts and schedule (later)

Originally planned, now **after start 5 and only if necessary** (approximately 4 weeks):

| Week (old) | Contents | Decrease |
|---|---|---|
| 17 | `ppc-app-kern` (Rust, UniFFI), app endpoints in ppc-edge (equal API, push registration), domain shortcut, store accounts | APP-01 |
| 18 | iPhone app: catalog, account, passkey, shopping cart, checkout | APP-02 to APP-05 |
| 19 | Android app: same scope | APP-02 to APP-05 |
| 20 | Push, serial number scan, QR transfer, accessibility, store filing | APP-06 to APP-09 |

The installable Web app for Windows and Mac is created in week 14.

Co-author: OpenAI Codex
