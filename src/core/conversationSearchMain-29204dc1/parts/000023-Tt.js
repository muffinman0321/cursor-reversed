Tt = class extends Error {
    constructor(e) {
      super(e instanceof Error ? e.message : "Conversation search source database operation failed", {
        cause: e
      }), this.name = "ConversationSearchSourceDatabaseError";
    }
  }