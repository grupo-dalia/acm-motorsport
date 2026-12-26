import { GamePage, gameMetadata } from "@/components/juego/game-page";

export const metadata = gameMetadata("es");

export default function Page() {
  return <GamePage locale="es" />;
}
