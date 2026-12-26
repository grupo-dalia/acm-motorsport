import { GamePage, gameMetadata } from "@/components/juego/game-page";

export const metadata = gameMetadata("en");

export default function Page() {
  return <GamePage locale="en" />;
}
