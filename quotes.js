// quotes.js
// Bhagavad Gita verses grouped by mood.
// Each entry includes: verse text, reference, and a gentle interpretation.

const gitaQuotesByMood = {
  happy: [
    {
      text:
        "That person who is devoted to the welfare of all beings, who is free from selfish attachment and inner agitation, attains lasting peace.",
      ref: "Bhagavad Gita 5.25",
      interpretation:
        "Joy deepens when it flows outward in quiet kindness. Let your happiness soften the world around you."
    },
    {
      text:
        "He who finds inner joy, enjoys inner delight and is illumined by inner light, that yogi attains union with the Divine and becomes one with the Self.",
      ref: "Bhagavad Gita 5.24",
      interpretation:
        "Beneath all changing experiences, there is a still, steady joy. Notice the place in you that does not come and go."
    },
    {
      text:
        "Delight in the Self, illumined and peaceful, that person is not shaken even in great sorrow.",
      ref: "Bhagavad Gita 6.22",
      interpretation:
        "Let your current happiness rest on something deeper than circumstances — the quiet presence of being alive."
    },
    {
      text:
        "Whatever you do, whatever you eat, whatever you offer or give, whatever austerity you perform, do that as an offering to Me.",
      ref: "Bhagavad Gita 9.27",
      interpretation:
        "Let your joy be an offering. Even small moments of gladness can be a way of saying thank you to life."
    },
    {
      text:
        "The wise see the same Self in a humble sage, a cow, an elephant, a dog and an outcaste.",
      ref: "Bhagavad Gita 5.18",
      interpretation:
        "Let your happiness expand into humility and inclusion. Joy can recognize itself in every being."
    }
  ],
  sad: [
    {
      text:
        "You grieve for those who should not be grieved for, yet you speak words of wisdom. The wise lament neither for the living nor for the dead.",
      ref: "Bhagavad Gita 2.11",
      interpretation:
        "Your sorrow is seen and honored. Beyond all coming and going, there is something in you that remains untouched."
    },
    {
      text:
        "As a person puts on new garments, giving up old ones, the soul similarly accepts new material bodies, giving up the old and useless ones.",
      ref: "Bhagavad Gita 2.22",
      interpretation:
        "Change and loss are woven into existence. Your sadness can be a doorway to a wider understanding of this movement."
    },
    {
      text:
        "The Self is never born, nor does it die; having once existed, it never ceases to be. It is unborn, eternal, ever‑existing, and primeval.",
      ref: "Bhagavad Gita 2.20",
      interpretation:
        "Even when everything feels fragile, there is a quiet, enduring presence within you that does not break."
    },
    {
      text:
        "The contact of the senses with their objects gives rise to cold and heat, pleasure and pain. They come and go; they are impermanent. Endure them bravely.",
      ref: "Bhagavad Gita 2.14",
      interpretation:
        "This heaviness too is a passing visitor. You do not need to force it away; you can simply stay with it gently."
    },
    {
      text:
        "Perform your duty with an even mind in success and failure. Such equanimity is called yoga.",
      ref: "Bhagavad Gita 2.48",
      interpretation:
        "You are not defined by how bright or dim you feel today. Showing up gently is already enough."
    }
  ],
  angry: [
    {
      text:
        "When one dwells on sense‑objects, attachment to them is born. From attachment arises desire, from desire anger is born.",
      ref: "Bhagavad Gita 2.62",
      interpretation:
        "Your anger has a story. Instead of fighting it, you might softly ask: what unmet wish lies underneath?"
    },
    {
      text:
        "From anger arises delusion; from delusion, loss of memory; from loss of memory, the destruction of discrimination; from the destruction of discrimination, one is lost.",
      ref: "Bhagavad Gita 2.63",
      interpretation:
        "Anger can blur your inner clarity. Noticing it kindly is the first step to remembering what truly matters to you."
    },
    {
      text:
        "That person whose mind remains undisturbed amidst misfortune, who does not crave pleasures and is free from attachment, fear and anger, is called a sage of steady wisdom.",
      ref: "Bhagavad Gita 2.56",
      interpretation:
        "Even if steadiness feels far away right now, each moment of pausing with your anger plants a seed of wisdom."
    },
    {
      text:
        "The yogi who has controlled the mind, who is peaceful, whose passions are quieted, and who is free from stain, is said to have realized the Self.",
      ref: "Bhagavad Gita 6.18",
      interpretation:
        "Your energy is powerful. With time and care, that same fire can become a clear, steady warmth."
    },
    {
      text:
        "Serenity of mind, gentleness, silence, self‑control, and purity of heart — these are the disciplines of the mind.",
      ref: "Bhagavad Gita 17.16",
      interpretation:
        "Anger can be invited into a quieter room inside you, where it is heard, but not allowed to rule."
    }
  ],
  anxious: [
    {
      text:
        "Fix your mind on Me alone, rest your thoughts in Me alone, and in Me alone you will live hereafter. Of this there is no doubt.",
      ref: "Bhagavad Gita 12.8",
      interpretation:
        "When thoughts race, you may rest them in something larger than any single fear — the simple fact of being held by life."
    },
    {
      text:
        "Abandoning all desires born of the mind, and restraining the senses from all sides, one gradually attains peace.",
      ref: "Bhagavad Gita 6.24",
      interpretation:
        "You need not force the mind to be still. Gently loosening one worry at a time is enough."
    },
    {
      text:
        "One who is moderate in eating and recreation, balanced in work, and regulated in sleep, can mitigate all sorrows by practicing yoga.",
      ref: "Bhagavad Gita 6.17",
      interpretation:
        "Small, balanced actions — a breath, a sip of water, a pause — can slowly soften the tightness inside."
    },
    {
      text:
        "For one whose mind is unsteady, self‑realization is difficult. But the mind under control is the best friend of the Self.",
      ref: "Bhagavad Gita 6.6",
      interpretation:
        "Your mind is not your enemy. With patience, it can become a gentle companion rather than a restless critic."
    },
    {
      text:
        "Wherever the restless and unsteady mind wanders away, let one repeatedly bring it back under the control of the Self.",
      ref: "Bhagavad Gita 6.26",
      interpretation:
        "You are allowed to begin again, as many times as needed. Each return to this moment is a quiet act of courage."
    }
  ],
  lazy: [
    {
      text:
        "That which in the beginning is like poison but at the end is like nectar, born of the calm understanding of the Self, that happiness is said to be of the nature of sattva.",
      ref: "Bhagavad Gita 18.37",
      interpretation:
        "The first step toward what is nourishing can feel heavy. Even the smallest movement of care counts."
    },
    {
      text:
        "One should lift oneself by oneself; one should not degrade oneself. For the Self alone is one’s friend, and the Self alone is one’s enemy.",
      ref: "Bhagavad Gita 6.5",
      interpretation:
        "Instead of harshness toward your lack of energy, you might ask: what is the kindest support I can offer myself now?"
    },
    {
      text:
        "Action is better than inaction. Perform your duty, for even the maintenance of your body cannot be accomplished without action.",
      ref: "Bhagavad Gita 3.8",
      interpretation:
        "You don’t have to do everything — only the next gentle, honest thing in front of you."
    },
    {
      text:
        "By work alone, without attachment, one truly reaches the Supreme.",
      ref: "Bhagavad Gita 3.19",
      interpretation:
        "Release the pressure of results. A small, sincere effort is already meaningful, whether or not it looks impressive."
    },
    {
      text:
        "Even a little of this dharma protects one from great fear.",
      ref: "Bhagavad Gita 2.40",
      interpretation:
        "A tiny step in the direction of your own well‑being is not small; it is a quiet act of protection."
    }
  ],
  confused: [
    {
      text:
        "My nature is overpowered by weakness and my mind is confused about my duty. I ask You to tell me clearly what is good for me.",
      ref: "Bhagavad Gita 2.7",
      interpretation:
        "Confusion is not failure; it is the honest admission that you are ready to listen more deeply."
    },
    {
      text:
        "Better to follow one’s own dharma, even imperfectly, than to follow another’s dharma perfectly.",
      ref: "Bhagavad Gita 3.35",
      interpretation:
        "You are allowed to walk your own path, uncertainly and unevenly. Someone else’s clarity is not your measure."
    },
    {
      text:
        "When your intellect crosses beyond the tangled maze of delusion, then you shall attain indifference to what has been heard and what is yet to be heard.",
      ref: "Bhagavad Gita 2.52",
      interpretation:
        "So many voices can pull you in different directions. Somewhere beneath them, there is a quieter knowing."
    },
    {
      text:
        "Just as a lamp in a windless place does not flicker, such is the disciplined mind of a yogi, absorbed in the Self.",
      ref: "Bhagavad Gita 6.19",
      interpretation:
        "Clarity often comes after stillness, not before. For now, you may simply sit with the questions."
    },
    {
      text:
        "Whatever you do, whatever you consume, whatever you offer or give away, and whatever austerities you perform — do that as an offering to Me.",
      ref: "Bhagavad Gita 9.27",
      interpretation:
        "Even your confusion can be offered up. You do not need complete understanding in order to live sincerely."
    }
  ],
  grateful: [
    {
      text:
        "I am the taste in water, the light in the sun and the moon, the sacred syllable Om in the Vedas, the sound in ether and the ability in man.",
      ref: "Bhagavad Gita 7.8",
      interpretation:
        "Gratitude can widen into wonder. Ordinary things — water, light, breath — are quiet gifts arriving again and again."
    },
    {
      text:
        "With a leaf, a flower, a fruit or water, any offering made with devotion — that I accept from the pure‑hearted.",
      ref: "Bhagavad Gita 9.26",
      interpretation:
        "What matters is not the size of the gift, but the softness of the heart that offers it."
    },
    {
      text:
        "I am the Self seated in the hearts of all creatures; I am the beginning, the middle and also the end of all beings.",
      ref: "Bhagavad Gita 10.20",
      interpretation:
        "Your thankfulness is a way of recognizing the same quiet life moving through all forms, including you."
    },
    {
      text:
        "Those who are free from pride and delusion, who have conquered the evil of attachment, who dwell constantly in the Self, who are free from desires and dualities, reach that imperishable state.",
      ref: "Bhagavad Gita 15.5",
      interpretation:
        "Gratitude can gently loosen pride and grasping, leaving a simpler, more open way of being."
    },
    {
      text:
        "To those who are constantly devoted and who worship Me with love, I give the understanding by which they can come to Me.",
      ref: "Bhagavad Gita 10.10",
      interpretation:
        "Sincere appreciation can itself be a kind of guidance, quietly pointing you toward what truly nourishes you."
    }
  ]
};

// Simple reflection questions for each mood.
const reflectionQuestionsByMood = {
  happy: [
    "In this moment of happiness, what are you quietly grateful for?",
    "How does joy feel in your body right now? Where do you notice it most?",
    "If this happiness could speak, what would it gently say to you?",
    "What simple thing is contributing to your happiness that you often overlook?",
    "How might you share a small piece of this light with someone else, without exhausting yourself?"
  ],
  sad: [
    "What does your sadness wish you would finally acknowledge or honor?",
    "If you did not have to be strong for anyone, what would you allow yourself to feel?",
    "What loss or longing sits quietly beneath this heaviness?",
    "Is there a small comfort — a memory, a place, a person — that your heart turns toward?",
    "What would it mean to be kind to yourself in this sadness, just for today?"
  ],
  angry: [
    "What value or boundary inside you feels crossed right now?",
    "If your anger were a protector, what would it be trying to protect?",
    "What part of your story feels unseen or unheard in this situation?",
    "Is there a gentler need hiding beneath this intensity?",
    "If anger did not have to act, how would it like to be simply witnessed?"
  ],
  anxious: [
    "What is your mind trying so hard to protect you from in this moment?",
    "Which fear feels the loudest, and what does it imagine might happen?",
    "Is there a smaller, more immediate truth that feels steadier than the stories in your head?",
    "What is one tiny action — or inaction — that could offer you a bit more safety right now?",
    "How does your body ask to be supported when worry grows strong?"
  ],
  lazy: [
    "What is your tiredness asking you to pause and notice?",
    "Where might you be carrying expectations that feel heavier than you can hold today?",
    "If you allowed this low energy without judgment, what gentle need would appear?",
    "What is one very small, compassionate step that would feel doable right now?",
    "In what ways might rest itself be a quiet act of wisdom for you in this season?"
  ],
  confused: [
    "What question is truly alive for you beneath all the surface questions?",
    "Which voices or expectations are crowding your own inner knowing?",
    "If you did not have to decide today, what would you like simply to understand more clearly?",
    "Where in your body do you feel this confusion, and how might that place be comforted?",
    "What tiny piece of the situation already feels clear, even if everything else does not?"
  ],
  grateful: [
    "What, in this very ordinary moment, quietly fills you with thanks?",
    "Who or what has carried you in ways you rarely recognize?",
    "How does gratitude soften the way you hold your own past and future?",
    "If you could send a wordless thank‑you outward, where would you direct it?",
    "How might you offer gratitude to your own body and heart for bringing you here?"
  ]
};


