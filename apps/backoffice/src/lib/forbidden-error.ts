export class ForbiddenError extends Error {
  constructor() {
    super("The user has no permission to open this screen");
    this.name = "ForbiddenError";
  }
}
