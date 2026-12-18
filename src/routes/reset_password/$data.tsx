import { createFileRoute } from "@tanstack/react-router";
import { ResetPage } from "../reset_password";

export const Route = createFileRoute("/reset_password/$data")({ component: ResetPage });
