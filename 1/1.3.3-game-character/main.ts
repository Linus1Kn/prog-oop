import Character from "./game-character.ts";

const character1 = new Character("", 100);

character1.takeDamage(20)
character1.heal(20)

character1.takeDamage(99999)
if (character1.isAlive()) {
    console.log("The character is alive.");
} else {
    console.log("The character has been defeated.");
}
character1.heal(99999)

character1.heal(-50)
character1.takeDamage(-2)

character1.showInfo()

