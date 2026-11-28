import { appRoot } from "@prisma/composer";
import service from "./service.mjs";

export default appRoot("test", ({ provision }) => {
  provision(service);
});
