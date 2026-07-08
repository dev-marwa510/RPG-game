/*Declaring initial player stats*/
let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];  //"dagger", "sword" later

/*DOM elements references for buttons and text displays*/
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

const weapons = [
    {
        name: "stick",
        power: 5
    },
    {
        name: "dagger",
        power: 30
    },
    {
        name: "claw hammer",
        power: 50
    },
    {
        name: "sword",
        power: 100
    },
];

const monsters = [
    {
        name: "slime",
        level: 2,
        health: 15
    },
    {
        name: "fightBeast",
        level: 8,
        health: 60
    },
    {
        name: "goTown",
        level: 20,
        health: 300
    }
];

const locations = [
    {
        name: "town square",
        "buttonText": ["Go to store", "go to cave", "fight dragone"],
        "buttonFunctions": [goStore, goCave, fightDragon],
        text: "You are in th town square. You see a sign tht says \"Store\"."
    },
    {
        name: "store",
        "buttonText": ["Buy 10 health (10 gold)", "Buy weapon (30 gold)", "Go to town square"],
        "buttonFunctions": [buyHealth, buyWeapon, goTown],
        text: "You enter the store"
    },
    {
        name: "cave",
        "buttonText": ["fight Slime", "fight Fang beast", "Go to town square"],
        "buttonFunctions": [fightSlime, fightBeast, goTown],
        text: "You enter the cave. You see some monsters"
    },
    {
        name: "fight",
        "buttonText": ["Attck", "Dodge", "Run"],
        "buttonFunctions": [attack, dodge, goTown],
        text: "You are fighting a monseter"
    },
    {
        name: "kill monsters",
        "buttonText": ["Go to town square", "Go to town square", "Go to town square"],
        "buttonFunctions": [goTown, goTown, goTown],
        text: "The monster screams 'Arg' as he dies. You gain experience points and find gold."
    },
    {
        name: "lose",
        "buttonText": ["replay?", "replay?", "replay?"],
        "buttonFunctions": [restart, restart, restart],
        text: "You died."
    },
    {
        name: "win",
        "buttonText": ["replay?", "replay?", "replay?"],
        "buttonFunctions": [restart, restart, restart],
        text: "You defeat the dragon! you won the game!!"
    }
];

//initialize button
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

function update(location) {
    monsterStats.style.display = "none";
    button1.innerText = location["buttonText"][0];
    button2.innerText = location["buttonText"][1];
    button3.innerText = location["buttonText"][2];
    button1.onclick = location["buttonFunctions"][0];
    button2.onclick = location["buttonFunctions"][1];
    button3.onclick = location["buttonFunctions"][2];
    text.innerText = location.text;
}
function goTown() {
    update(locations[0]);
}

function goStore() {
    update(locations[1]);
}

function goCave() {
    update(locations[2]);
}

function buyHealth() {
    if (gold >= 10) {
        gold -= 10;
        health += 10;
        goldText.innerText = gold;
        healthText.innerText = health;
    } else {
        text.innerText = "You do not hve enough gold to buy health.";
    }

}
function buyWeapon() {
    if (currentWeapon < weapons.length - 1) {
        if (gold >= 30) {
            gold -= 30;
            currentWeapon++;
            goldText.innerText = gold;
            let newWeapon = weapons[currentWeapon].name;
            text.innerText = "You now have a " + newWeapon;
            inventory.push(newWeapon);
            text.innerText += "In your inventory you have:" + inventory;
        } else {
            text.innerText = "You do not hve enough gold to buy a weapon.";
        }
    } else {
        text.innerText = "You already have the most powerful weapon";
        button2.innerText = "Sell weapon for 15 gold";
        button2.onclick = sellWeapon;
    }
} 
    
function sellWeapon() {
    if (inventory.length > 1) {
        gold += 15;
        goldText.innerText = gold;
        let currentWeapon = inventory.shift();
        text.innerText = "You sold a:" + currentWeapon;
        text.innerText += "In your inventory you have:" + inventory;
    } else {
        text.innerText = "Do not sell your only weapon!";
    }
}

function fightSlime() {
    fighting = 0;
    goFight();
}

function fightBeast() {
    fighting = 1;
    goFight();
}

function fightDragon() {
    fighting = 2;
    goFight();
}

function goFight() {
    update(locations[3]);
    monsterHealth = monsters[fighting].health;
    /*Update CSS style with js */
    monsterStats.style.display = "block";
    monsterNameText.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monsterHealth;
}

function attack() {
    text.innerText = "The " + monsters[fighting].name + " is attacking.";
    text.innerText += " You are attacking it with your " + weapons[currentWeapon].name;
    health -= monsters[fighting].level;
    monsterHealth -= weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1;
    healthText.innerText = health;
    monsterHealthText.innerText = monsterHealth;
    if (health <= 0) {
        lose();
    } else if (monsterHealth <= 0) {
        fighting == 2 ? winGame() : defeatMonster();
    }
}

function dodge() {
    text.innerText = "You dodged your attack from " + monsters[fighting].name;
}

function defeatMonster() {
    gold += Math.floor(monsters[fighting].level * 6.7)
    xp += monsters[fighting].level;
    goldText.innerText = gold;
	xpText.innerText = xp;
    update(locations[4]);
}

function lose() {
    update(locations[5]);
}

function winGame() {
    update(locations[6]);
}

function restart() {
    xp = 0;
    health = 100;
    gold = 50;
    currentWeapon = 0;
    inventory = ["stick"];
    fighting;
    monsterHealth;
    goldText.innerText = gold;
    healthText.innerText = health;
    xpText.innerText = xp;
    goTown();
}

 //min 4:28:29