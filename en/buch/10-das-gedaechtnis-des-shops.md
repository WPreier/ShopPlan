> English machine translation for review · Co-author OpenAI Codex · [German source](../../buch/10-das-gedaechtnis-des-shops.md)

# 10 The store's memory: Journal, Hash and Seal

**The most important thing in one sentence:** Every business incident is written in a journal that no one can change unnoticed, and closed every day with two digital seals.

## Why a journal?

A merchant must record his business, so that one can not change something unnoticed later (§ 131 [AT-BAO], § 190 [AT-UGB]). In the past, this was a bound book with a pen: erasure was seen. You can change everything in the computer without any trace. That's why it needs a trick.

## The trick: the hash

Ein **Hash** is like a fingerprint for data. A calculation method (at PPC: SHA-256) makes any data a short number. Two characteristics are important:

1. Same data always gives the same fingerprint.
2. If you change even one sign, you will create a completely different fingerprint, and you cannot deliberately create data with a particular fingerprint.

## The Chain

Each entry in the journal contains the fingerprint of the **previous** Entry. If someone changes entry 500, his fingerprint no longer fits the one stored in entry 501, and the chain is visibly broken. Like a pearl necklace, where every pearl is knotted with the previous one.

## The seals

Every day, the shop holds all the documents of the day in a **Merkle tree** together: two fingerprints are added together to a new one, then two more, up to the top only one left, the **Root** [T-38]. This root is **Sealed**- digitally signed, twice:

- with **Ed25519**, a good practice today [T-05];
- with **ML-DSA-65**The Court of Justice has held that the Court of Justice has failed to fulfil its obligations under Article 85 of the Treaty. **Quantum computers** [T-02].

Why twice? If one of the two procedures is cracked in the future, the other will hold. Evidence must last seven to ten years, and no one knows exactly when quantum computers are strong enough.

The seal is stored in a memory that does not delete anything (**WORM** = write once, read many), and made public.

## Check yourself

The customer receives a charge for each invoice **Test package**: the invoice, a signed accompanying file with the way through the Merkle tree (Merkle proof) and a test program, which **on your own computer** The So everyone can show that their invoice is part of the published daily stand without seeing any other invoices.

## Same transaction

An important detail: The entry in the journal is done **in the same step** The Commission has also decided to initiate proceedings against the applicant for annulment of the contested decision.**Transaction**). Either both are saved or nothing. So it can never happen that a sale is stored, but missing in the journal.

## Note

- A hash is a fingerprint; the chain of fingerprints makes changes visible.
- Daily seals with two procedures also protect against future quantum computers.
- Each customer can check his or her invoice himself.

## To reflect

1. Why is it not enough to simply protect the journal with a password?
2. Why is it good to make the seal public?

**More precisely, in the plan:** [Kap. 06](../docs/06-journal.md), [Kap. 40](../docs/40-ausfallmodell-integritaet.md), graphic [Journal](../../diagramme/06_journal_integritaet.png), [Novelty N-02](../neuheiten/N-02-journal-pqc-siegel.md).
