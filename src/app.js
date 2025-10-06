const express = require("express");
const app = express();
const port = 3000;

const lesQuestions = [
    {
        "id": 1,
        "question": "Combien fait 10² ?",
        "options": ["100", "1000", "10"],
        "correctAnswer": "100"
    },
    {
        "id": 2,
        "question": "Quelle planète est connue sous le nom de planète rouge ?",
        "options": ["Venus", "Pluton", "Mars"],
        "correctAnswer": "Mars"
    },
    {
        "id": 3,
        "question": "Quelle est la plus grande planète de notre système solaire ?",
        "options": ["Jupiter", "Terre", "Mars"],
        "correctAnswer": "Jupiter"
    },
    {
        "id": 4,
        "question": "Quelle est la capitale du Japon ?",
        "options": ["Konaha", "Tokyo", "Irushima"],
        "correctAnswer": "Tokyo"
    },
    {
        "id": 5,
        "question": "Quel est l'aliment de base des Malagasy ?",
        "options": ["manioc", "ravitoto", "riz"],
        "correctAnswer": "riz"
    },
    {
        "id": 6,
        "question": "En quelle année Madagascar a obtenu son indépendance ?",
        "options": ["1958", "1960", "1950"],
        "correctAnswer": "1960"
    }
];

app.get("/question", (req, res) => {
    res.status(200).json(lesQuestions);
});

app.get("/reponse/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const question = lesQuestions.find(q => q.id === id);

    if (!question) {
        return res.status(404).json({ error: "Question non trouvée" });
    }

    res.status(200).json({ id: question.id, correctAnswer: question.correctAnswer });
});

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});

