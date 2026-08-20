# Security Specification for EduMart Firebase Database

## 1. Data Invariants
1. **User Identity Invariant**: A user can only create or modify their own user profile `/users/{userId}` where `userId == request.auth.uid`. A student cannot modify system privileges or change another user's role.
2. **Product Catalog Invariant**: Products are publicly readable by any authenticated or browsing student. Only verified sellers or administrators can publish or update product inventory (`sellerId == request.auth.uid`).
3. **Order Ownership Invariant**: A student can only create and read orders where `userId == request.auth.uid`. Orders cannot be mutated by unauthenticated actors or other students.
4. **Review Authenticity Invariant**: A student review `/reviews/{reviewId}` must have `userId == request.auth.uid`. Reviews cannot be fabricated on behalf of other students. Helpful upvotes increment only valid numerical counts.
5. **Wishlist Privacy Invariant**: A student's saved items `/users/{userId}/wishlist/{wishlistId}` can only be accessed, created, and deleted by the owning student (`request.auth.uid == userId`).

## 2. The "Dirty Dozen" Threat Payloads
1. **Spoofed User Creation**: Attempting to write `/users/target-victim-id` with `auth.uid = attacker-id`. -> PERMISSION_DENIED.
2. **Admin Escalation**: Student attempting to set `role: "admin"` or `isAdmin: true` on user document. -> PERMISSION_DENIED.
3. **Ghost Field Insertion in Product**: Writing a product with unapproved hidden fields like `{ maliciousFlag: true }`. -> PERMISSION_DENIED.
4. **Order Hijack Attack**: Attacker querying all students' orders via a blanket query. -> PERMISSION_DENIED.
5. **Order Fake Creation**: Writing an order with `userId: "other-student-uid"`. -> PERMISSION_DENIED.
6. **Order Amount Alteration**: Modifying existing order totals after placement. -> PERMISSION_DENIED.
7. **Cross-User Wishlist Inspection**: Student A querying `/users/student-B/wishlist`. -> PERMISSION_DENIED.
8. **Cross-User Wishlist Deletion**: Student A deleting an item in Student B's wishlist. -> PERMISSION_DENIED.
9. **Fake Verified Review**: Submitting a review with `userId: "admin-uid"` or `userName: "Official University"`. -> PERMISSION_DENIED.
10. **Review Star Poisoning**: Submitting a rating of `10` stars or negative numbers. -> PERMISSION_DENIED.
11. **Denial of Wallet ID Poisoning**: Document IDs with 2KB payload strings or SQL-injection characters. -> PERMISSION_DENIED.
12. **Unauthenticated Order Listing**: Unauthenticated visitor attempting to list `/orders`. -> PERMISSION_DENIED.
