# Study experience release checks

Deploy the sync handler and storage adapter together before distributing the new app bundle. The existing workspace_documents table stores the canonical workspace and transfer receipts in one revisioned JSON document. Keep the compatible handler deployed when rolling back the frontend.

1. On a preview deployment, sign in with a test account that has an older workspace. Open an old installed client, edit a reference bookmark, then reopen My Study on the new client. Check the bookmark, lecture starts, favorites and dashboard order.
2. As a guest, start and complete a lecture, star a track and change reading size. Sign in and open the same account in a second browser. Check that an existing explicit account preference wins and that guest-only progress appears. Repeat on a shared device using **Keep guest study on this device**.
3. Interrupt sync, sign out and switch accounts. Return to the original account and retry. A pending guest transfer belongs to its original account and each transfer is applied once. Export a backup and verify the saved study data.
4. Open a saved paper tree, inspect a matched lecture and a paper-only concept, and use browser Back to return to the accepted tree. Reload the result page and reopen the exported tree. Generating a fresh tree with a test paper and an authorized provider key is the only step that contacts the model.
