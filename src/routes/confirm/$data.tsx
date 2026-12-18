import { createFileRoute } from "@tanstack/react-router";
import { ConfirmPage } from "../confirm";

export const Route = createFileRoute("/confirm/$data")({ component: ConfirmPage });
