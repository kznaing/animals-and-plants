const ANIMALS = [
  { name: "alligator", desc: "Alligators have big jaws full of sharp teeth and love to float in warm rivers. They are great swimmers!" },
  { name: "alpaca", desc: "Alpacas are fluffy and friendly with long necks. Their soft wool keeps them warm in the mountains." },
  { name: "ant", desc: "Ants are tiny but super strong — they can carry things much bigger than themselves! They work together in big teams." },
  { name: "anteater", desc: "Anteaters have long noses and sticky tongues for slurping up ants. They have no teeth at all!" },
  { name: "badger", desc: "Badgers are black and white diggers with strong claws. They live in cozy underground homes called setts." },
  { name: "bat", desc: "Bats sleep upside down during the day and fly at night. They use sounds to find their way in the dark!" },
  { name: "bear", desc: "Bears love honey and fish. In winter, some bears sleep in a cozy den for months!" },
  { name: "beaver", desc: "Beavers build dams with sticks and mud to make ponds. Their flat tails help them swim!" },
  { name: "bee", desc: "Bees buzz from flower to flower collecting nectar. They work together to make sweet honey." },
  { name: "bison", desc: "Bison are big, shaggy animals with humps on their backs. They graze on grass in wide open fields." },
  { name: "buffalo", desc: "Buffalo have big curved horns and love to cool off in muddy water. They live in big herds." },
  { name: "butterfly", desc: "Butterflies start as caterpillars, then grow colorful wings and flutter from flower to flower." },
  { name: "camel", desc: "Camels can walk for days in the hot desert without water. Their humps store food for the journey." },
  { name: "canary", desc: "Canaries are little yellow birds with beautiful songs. They love to sing sweet tunes!" },
  { name: "cat", desc: "Cats love to purr when they are happy. They sleep a lot and always land on their feet!" },
  { name: "caterpillar", desc: "Caterpillars munch on leaves all day. One day they turn into beautiful butterflies!" },
  { name: "chameleon", desc: "Chameleons can change color to match where they are! Their eyes can look in two directions at once." },
  { name: "cheetah", desc: "Cheetahs are the fastest animals on land. They can run faster than a car on a city road!" },
  { name: "chicken", desc: "Chickens cluck and peck at the ground for food. Hens lay eggs, and little chicks say \\\"peep!\\\"" },
  { name: "chipmunk", desc: "Chipmunks stuff their cheeks full of nuts and seeds. They love to scamper around in the forest." },
  { name: "cockatoo", desc: "Cockatoos are white birds with fancy crests on their heads. They love to dance and make noise!" },
  { name: "cow", desc: "Cows say \\\"moo\\\" and give us milk. They spend their days munching grass in green fields." },
  { name: "coyote", desc: "Coyotes are clever wild dogs with pointy ears. They howl and yip to talk to each other." },
  { name: "crab", desc: "Crabs walk sideways on the beach with their claws. They love to hide under rocks and in the sand." },
  { name: "crane", desc: "Cranes are tall, graceful birds with long legs. They dance and leap in the air!" },
  { name: "crocodile", desc: "Crocodiles have big jaws full of sharp teeth. They float quietly in rivers, with only their eyes above the water." },
  { name: "crow", desc: "Crows are smart black birds that can solve puzzles. They say 'caw, caw!'" },
  { name: "deer", desc: "Deer are gentle animals with long legs for running fast. Boy deer grow beautiful antlers." },
  { name: "dog", desc: "Dogs are loyal friends who love to play fetch. Their tails wag when they are excited!" },
  { name: "dolphin", desc: "Dolphins are smart sea animals that jump and play in waves. They talk to each other with clicks and whistles." },
  { name: "donkey", desc: "Donkeys are gentle animals with long ears. They say 'hee-haw!' and love to carry things." },
  { name: "dove", desc: "Doves are soft white birds that coo gently. They are a symbol of peace and love." },
  { name: "dragonfly", desc: "Dragonflies have shiny wings and zoom around ponds. They can fly forwards, backwards and even upside down!" },
  { name: "duck", desc: "Ducks say \\\"quack!\\\" and love to swim in ponds. Their webbed feet help them paddle." },
  { name: "eagle", desc: "Eagles soar high in the sky with sharp eyes that can spot tiny things far below." },
  { name: "elephant", desc: "Elephants are the biggest land animals. They use their long trunks like a hand to pick up food." },
  { name: "elk", desc: "Elk are big deer with huge antlers. They bugle loudly in the mountains." },
  { name: "falcon", desc: "Falcons are the fastest flyers in the sky! They dive down super fast to catch their food." },
  { name: "ferret", desc: "Ferrets are playful little animals that love to wiggle and hop. They like to hide in tunnels and tubes." },
  { name: "firefly", desc: "Fireflies light up the night with their glowing bottoms! They twinkle like tiny stars." },
  { name: "flamingo", desc: "Flamingos stand on one leg and are pink because of the food they eat. They love living in big flocks." },
  { name: "fox", desc: "Foxes are clever and quick, with big pointy ears and a bushy tail. They love to play and pounce." },
  { name: "frog", desc: "Frogs hop and say \\\"ribbit!\\\" They start life as tadpoles swimming in the water." },
  { name: "gazelle", desc: "Gazelles are graceful and super fast. They leap high into the air when they play." },
  { name: "gecko", desc: "Geckos are little lizards with sticky toes that can climb walls! Some can even walk on ceilings." },
  { name: "gibbon", desc: "Gibbons are small apes that swing through trees with their long arms. They sing loud, beautiful songs." },
  { name: "giraffe", desc: "Giraffes are the tallest animals on land. Their long necks help them eat leaves high up in trees." },
  { name: "goat", desc: "Goats are curious climbers who love to nibble leaves. They say \\\"maa!\\\" and hop around playfully." },
  { name: "goose", desc: "Geese say 'honk!' and love to swim in ponds. They fly in a V shape when they travel." },
  { name: "gorilla", desc: "Gorillas are gentle giants who live in forest families. They beat their chests and love to play." },
  { name: "grasshopper", desc: "Grasshoppers can jump really far with their strong back legs. They make music by rubbing their legs together." },
  { name: "hamster", desc: "Hamsters are tiny pets with chubby cheeks for storing food. They love to run on their wheels!" },
  { name: "hare", desc: "Hares are like rabbits but with longer ears and legs. They can run super fast!" },
  { name: "hedgehog", desc: "Hedgehogs are covered in spiky quills to stay safe. They curl into a ball when they feel shy." },
  { name: "heron", desc: "Herons stand very still in shallow water waiting for fish. They have long legs and long beaks." },
  { name: "hippo", desc: "Hippos love splashing in rivers to stay cool. Even though they look chubby, they are strong swimmers." },
  { name: "horse", desc: "Horses love to run and gallop across fields. People ride them and brush their shiny manes." },
  { name: "hyena", desc: "Hyenas have a laugh that sounds like giggling! They live in family groups called clans." },
  { name: "iguana", desc: "Iguanas are green lizards that love to sunbathe. They can swim and climb trees too!" },
  { name: "jaguar", desc: "Jaguars are strong spotted cats that love water. They are great swimmers and climbers." },
  { name: "jellyfish", desc: "Jellyfish float and drift in the sea like soft umbrellas. They have no brain, bones or heart!" },
  { name: "kangaroo", desc: "Kangaroos hop on strong back legs and carry their babies, called joeys, in a pouch." },
  { name: "koala", desc: "Koalas sleep up to 20 hours a day in eucalyptus trees. They carry their babies in a pouch." },
  { name: "ladybug", desc: "Ladybugs are tiny red beetles with black spots. Farmers love them because they eat garden pests." },
  { name: "leopard", desc: "Leopards have golden fur with black spots called rosettes. They are amazing climbers." },
  { name: "lion", desc: "The lion is the king of the savanna. Its loud roar can be heard from far away!" },
  { name: "llama", desc: "Llamas are fluffy and friendly. They live in the mountains and hum softly when they are happy." },
  { name: "lobster", desc: "Lobsters live on the ocean floor and have big claws. They walk sideways like crabs!" },
  { name: "lynx", desc: "Lynx are wild cats with pointy tufted ears and short tails. They are great hunters in snowy forests." },
  { name: "macaw", desc: "Macaws are bright red, blue and yellow parrots. They can squawk loudly and copy words!" },
  { name: "meerkat", desc: "Meerkats stand up tall on their back legs to watch for danger. They live in big family groups." },
  { name: "monkey", desc: "Monkeys are playful and love to swing from tree to tree. They chatter and make funny faces." },
  { name: "moose", desc: "Moose are the biggest deer with huge antlers like hands. They love to munch leaves and swim!" },
  { name: "mouse", desc: "Mice are tiny and quick, with round ears and long tails. They love to nibble cheese and seeds." },
  { name: "octopus", desc: "Octopuses have eight arms and can change color like magic. They are very clever sea animals." },
  { name: "ostrich", desc: "Ostriches are the biggest birds in the world, but they can't fly. They run super fast on their long legs!" },
  { name: "otter", desc: "Otters love to slide, splash and play in rivers. They hold hands while they sleep so they don't drift away!" },
  { name: "owl", desc: "Owls stay awake at night and can turn their heads almost all the way around. They say \\\"hoot, hoot!\\\"" },
  { name: "panda", desc: "Giant pandas love munching bamboo all day. They are black and white and very cuddly-looking." },
  { name: "parrot", desc: "Parrots are colorful birds that can copy words people say. They love to chatter and play." },
  { name: "peacock", desc: "Peacocks spread their shiny blue and green tail feathers like a beautiful fan to show off." },
  { name: "pelican", desc: "Pelicans have huge beaks with a pouch for scooping up fish. They love to glide over the sea." },
  { name: "penguin", desc: "Penguins can't fly, but they swim like champions! They waddle on ice and slide on their bellies." },
  { name: "pig", desc: "Pigs are smart and love rolling in mud to stay cool. They say \\\"oink, oink!\\\"" },
  { name: "porcupine", desc: "Porcupines are covered in sharp quills to stay safe. They love to munch on leaves and bark." },
  { name: "puffin", desc: "Puffins are cute seabirds with colorful beaks. They are great swimmers and can dive deep!" },
  { name: "rabbit", desc: "Rabbits hop, hop, hop with their strong back legs. They love carrots and leafy greens." },
  { name: "raccoon", desc: "Raccoons wear a black mask and have ringed tails. They love to wash their food and explore at night." },
  { name: "reindeer", desc: "Reindeer have antlers and furry hooves for snowy lands. They pull Santa's sleigh on Christmas Eve!" },
  { name: "rhino", desc: "Rhinos have a big horn on their nose and thick skin like armor. They love mud baths!" },
  { name: "robin", desc: "Robins have bright red tummies and sing sweet songs. They are a happy sign of spring!" },
  { name: "shark", desc: "Sharks have been swimming in the ocean for a very long time. They glide through the water with strong tails." },
  { name: "sheep", desc: "Sheep wear fluffy wool coats that keep them warm. They say \\\"baa!\\\" and love to graze together." },
  { name: "snake", desc: "Snakes have no legs — they slither and slide along the ground. Some are long, long, long!" },
  { name: "squirrel", desc: "Squirrels collect nuts and hide them for winter. Their bushy tails help them balance in trees." },
  { name: "tiger", desc: "Tigers have stripes like fingerprints — no two are the same. They love to swim!" },
  { name: "turtle", desc: "Turtles carry their home on their backs! They move slowly but live a very long time." },
  { name: "whale", desc: "Whales are the biggest animals in the world! They sing songs under the sea and spout water from their heads." },
  { name: "wolf", desc: "Wolves live in family packs and howl at the moon. They work together to look after each other." },
  { name: "zebra", desc: "Every zebra has its own special stripe pattern. Zebras live together in big family groups." }
];

const PLANTS = [
  { name: "acacia", desc: "Acacia trees grow in hot, dry places and have flat tops like umbrellas. Giraffes love to munch their leaves!" },
  { name: "aloe-vera", desc: "Aloe vera is a spiky green plant with gooey gel inside its leaves. The gel helps soothe skin!" },
  { name: "anthurium", desc: "Anthuriums have shiny, heart-shaped flowers in red, pink or white. They love warm, cozy rooms." },
  { name: "apple-tree", desc: "Apple trees grow yummy apples we can pick and eat. One tree can grow hundreds of apples!" },
  { name: "azalea", desc: "Azaleas burst into bright pink, red and white flowers in spring. Bees love visiting them!" },
  { name: "bamboo", desc: "Bamboo is one of the fastest-growing plants in the world! Pandas love to munch on it." },
  { name: "banana-tree", desc: "Banana trees grow big bunches of sweet yellow bananas. Monkeys love them too!" },
  { name: "baobab", desc: "Baobab trees have super fat trunks that store water. They can live for hundreds of years!" },
  { name: "basil", desc: "Basil is a yummy herb with a sweet smell. People use its leaves in pasta and pizza!" },
  { name: "begonia", desc: "Begonias have pretty pink, red or white flowers and soft, round leaves. They love shady spots." },
  { name: "birch", desc: "Birch trees have white bark that peels like paper. They grow in cool, northern forests." },
  { name: "blueberry", desc: "Blueberry bushes grow tiny round blue berries. They are sweet, juicy and good for you!" },
  { name: "bougainvillea", desc: "Bougainvillea is covered in bright pink, purple or orange flowers. It loves warm, sunny places!" },
  { name: "broccoli", desc: "Broccoli looks like a tiny green tree! It is a super healthy vegetable to eat." },
  { name: "cabbage", desc: "Cabbages grow in big round green heads. They are crunchy and full of vitamins." },
  { name: "cactus", desc: "Cacti live in hot deserts and store water in their thick stems. Watch out for their prickly spines!" },
  { name: "calathea", desc: "Calatheas have beautiful leaves with pretty patterns. At night, their leaves fold up like hands praying!" },
  { name: "camellia", desc: "Camellias bloom with soft, rose-like flowers in winter and spring. They come in pink, red and white." },
  { name: "carnation", desc: "Carnations are frilly flowers that smell sweet. They come in pink, red, white and yellow!" },
  { name: "carrot", desc: "Carrots grow underground and are crunchy and orange. They help keep your eyes healthy!" },
  { name: "cauliflower", desc: "Cauliflower is a white veggie that looks like a little cloud. It grows leaves around it like a hug!" },
  { name: "cedar", desc: "Cedar trees are tall evergreens with a lovely fresh smell. Their wood is used to build things." },
  { name: "cherry-blossom", desc: "Cherry blossom trees bloom with soft pink flowers in spring. In Japan, people have picnics under them!" },
  { name: "chili-pepper", desc: "Chili peppers are small and spicy! They add a hot kick to food, so take tiny bites." },
  { name: "chrysanthemum", desc: "Chrysanthemums are round, fluffy flowers in many colors. They bloom in autumn when other flowers fade." },
  { name: "cilantro", desc: "Cilantro is a fresh green herb with a strong smell. People sprinkle its leaves on yummy dishes." },
  { name: "coconut-tree", desc: "Coconut trees grow tall near beaches and drop big brown coconuts. Inside is sweet water and white flesh!" },
  { name: "corn", desc: "Corn grows tall in fields and makes sweet yellow kernels on a cob. Popcorn comes from corn!" },
  { name: "cucumber", desc: "Cucumbers are long, green and crunchy. They grow on vines and are great in salads!" },
  { name: "cypress", desc: "Cypress trees grow tall and thin like green pencils. They often line paths in sunny gardens." },
  { name: "daffodil", desc: "Daffodils are sunny yellow flowers that pop up in spring. They are one of the first flowers of the year!" },
  { name: "dahlia", desc: "Dahlias have big, bold flowers in red, pink, orange and purple. They bloom all summer long!" },
  { name: "daisy", desc: "Daisies have white petals around a sunny yellow center. They are simple, cheerful flowers!" },
  { name: "eggplant", desc: "Eggplants are shiny and purple, shaped like a big egg. They grow on bushy plants in warm gardens." },
  { name: "eucalyptus", desc: "Eucalyptus trees have a fresh, minty smell. Koalas love to eat their leaves and sleep in their branches!" },
  { name: "fern", desc: "Ferns have feathery green leaves that uncurl like a spiral. They love shady, damp places." },
  { name: "fiddle-leaf-fig", desc: "Fiddle-leaf figs have big, shiny leaves shaped like violins. They are popular houseplants!" },
  { name: "fig-tree", desc: "Fig trees grow sweet, soft figs that taste like honey. People have eaten figs for thousands of years!" },
  { name: "gardenia", desc: "Gardenias have white flowers that smell amazing, like sweet perfume. They bloom in warm weather." },
  { name: "garlic", desc: "Garlic grows underground in little bulbs. It has a strong smell and makes food taste yummy!" },
  { name: "geranium", desc: "Geraniums bloom with bright red, pink or purple flowers. They are easy to grow in pots and gardens." },
  { name: "ginger", desc: "Ginger grows underground as a spicy root. People use it in tea and yummy food!" },
  { name: "grapevine", desc: "Grapevines climb and twist, growing bunches of juicy grapes. Grapes can be green, red or purple!" },
  { name: "hibiscus", desc: "Hibiscus flowers are big and bright in red, pink or yellow. In warm places, they bloom all year!" },
  { name: "hydrangea", desc: "Hydrangeas grow big round balls of tiny flowers. Their color can change from pink to blue!" },
  { name: "iris", desc: "Irises have fancy purple, blue or yellow flowers that look like flags waving. They bloom in spring." },
  { name: "ivy", desc: "Ivy is a climbing plant that crawls up walls and trees. Its green leaves stay on all year!" },
  { name: "jade-plant", desc: "Jade plants have thick, round green leaves like little coins. People say they bring good luck!" },
  { name: "jasmine", desc: "Jasmine has tiny white flowers with a sweet, dreamy smell. It blooms at night in warm places." },
  { name: "lavender", desc: "Lavender is a purple flower that smells calm and lovely. Bees love it, and people use it to relax!" },
  { name: "lemon-tree", desc: "Lemon trees grow sour yellow lemons. We squeeze them into drinks and yummy food!" },
  { name: "lettuce", desc: "Lettuce grows in soft green leaves that are crunchy and fresh. It is the star of salads!" },
  { name: "lily", desc: "Lilies are tall, elegant flowers with a sweet smell. They come in white, pink, orange and yellow!" },
  { name: "lotus", desc: "Lotus flowers grow in ponds and float on the water. Their pink petals open wide in the morning sun!" },
  { name: "magnolia", desc: "Magnolia trees bloom with big, creamy white and pink flowers. They smell sweet and fresh!" },
  { name: "mango-tree", desc: "Mango trees grow sweet, juicy mangoes. Mangoes are called the king of fruits!" },
  { name: "maple", desc: "Maple trees have star-shaped leaves that turn red, orange and gold in autumn. Their sap makes maple syrup!" },
  { name: "marigold", desc: "Marigolds are bright orange and yellow flowers. They love the sun and keep garden bugs away!" },
  { name: "mint", desc: "Mint is a fresh herb that smells cool and sweet. People use it in tea, sweets and yummy drinks!" },
  { name: "money-tree", desc: "Money trees have braided trunks and shiny green leaves. People keep them at home for good luck!" },
  { name: "monstera", desc: "Monsteras have big green leaves with cool holes and splits. They are fun, trendy houseplants!" },
  { name: "moss", desc: "Moss is a soft, tiny green plant that grows like a carpet. It loves shady, damp places!" },
  { name: "oak", desc: "Oak trees are strong and can live for hundreds of years. They grow acorns that squirrels love to eat!" },
  { name: "olive-tree", desc: "Olive trees grow small green and black olives. Olive oil from their fruit is used in yummy cooking!" },
  { name: "onion", desc: "Onions grow underground in round bulbs. They can make your eyes water, but they make food taste great!" },
  { name: "orange-tree", desc: "Orange trees grow round, juicy oranges full of vitamin C. They smell sweet when they bloom!" },
  { name: "orchid", desc: "Orchids are fancy flowers with beautiful shapes and colors. They can bloom for months!" },
  { name: "palm", desc: "Palm trees grow tall with big leaves like fans. Coconuts and dates grow on some palms!" },
  { name: "parsley", desc: "Parsley is a fresh green herb with curly or flat leaves. People sprinkle it on food to make it tasty!" },
  { name: "peace-lily", desc: "Peace lilies have pretty white flowers and dark green leaves. They help clean the air indoors!" },
  { name: "peony", desc: "Peonies have big, fluffy pink flowers that smell sweet. They bloom in late spring!" },
  { name: "petunia", desc: "Petunias bloom with colorful trumpet-shaped flowers. They love sunny spots and bloom all summer!" },
  { name: "philodendron", desc: "Philodendrons have big, heart-shaped leaves and love to climb. They are easy houseplants!" },
  { name: "pine", desc: "Pine trees stay green all year and have long needles. They grow pinecones that hold their seeds!" },
  { name: "pitcher-plant", desc: "Pitcher plants have tube-shaped leaves that trap bugs! They are clever little bug-eaters." },
  { name: "poinsettia", desc: "Poinsettias have bright red leaves that look like flowers. They are famous Christmas plants!" },
  { name: "poppy", desc: "Poppies have soft, papery flowers in red, orange and pink. They sway gently in the breeze!" },
  { name: "potato", desc: "Potatoes grow underground and come in many shapes. We turn them into fries, mash and chips!" },
  { name: "pothos", desc: "Pothos is a trailing plant with heart-shaped leaves. It grows long vines that hang down beautifully!" },
  { name: "pumpkin", desc: "Pumpkins are big, round and orange. We carve them for Halloween and make yummy pumpkin pie!" },
  { name: "rice-plant", desc: "Rice plants grow in wet fields and give us rice. Rice is food for more than half the world!" },
  { name: "rose", desc: "Roses are famous for their sweet smell and soft petals. They come in red, pink, yellow and white!" },
  { name: "rosemary", desc: "Rosemary is a fragrant herb with needle-like leaves. People use it to flavor yummy roasted food!" },
  { name: "rubber-plant", desc: "Rubber plants have big, shiny dark green leaves. They grow tall and love bright light!" },
  { name: "sage", desc: "Sage is a soft, silvery herb with a warm smell. People use it in cooking and teas!" },
  { name: "snake-plant", desc: "Snake plants have tall, pointy leaves like green swords. They are super tough and easy to care for!" },
  { name: "spider-plant", desc: "Spider plants grow long leaves and baby plantlets that dangle like spiders. They are fun and easy to grow!" },
  { name: "strawberry", desc: "Strawberries are sweet, red and heart-shaped. They grow on low plants and are yummy to pick and eat!" },
  { name: "succulent", desc: "Succulents store water in their thick, fleshy leaves. They come in fun shapes and need little water!" },
  { name: "sunflower", desc: "Sunflowers are tall with big yellow faces that follow the sun. Their seeds make yummy snacks and oil!" },
  { name: "thyme", desc: "Thyme is a tiny herb with a warm, earthy smell. People use it to flavor soups and yummy dishes!" },
  { name: "tomato", desc: "Tomatoes grow on vines and are red, round and juicy. They are yummy in salads and sauces!" },
  { name: "tulip", desc: "Tulips are bright cup-shaped flowers that bloom in spring. They come in almost every color!" },
  { name: "turmeric", desc: "Turmeric is a golden root that makes food yellow and tasty. It is used in yummy curries!" },
  { name: "venus-flytrap", desc: "Venus flytraps are amazing plants that snap shut on bugs! Their leaves work like tiny traps." },
  { name: "violet", desc: "Violets are small, sweet purple flowers with heart-shaped leaves. They love shady garden corners!" },
  { name: "watermelon", desc: "Watermelons are big, green and juicy inside with red flesh. They are perfect for hot summer days!" },
  { name: "wheat", desc: "Wheat grows in golden fields and gives us grain. We make bread, pasta and cakes from wheat!" },
  { name: "willow", desc: "Willow trees have long, droopy branches that sway in the wind. They love growing near water!" },
  { name: "zinnia", desc: "Zinnias are bright, cheerful flowers in red, pink, orange and yellow. Butterflies love them!" }
];

let currentTab = "animals";

const grid = document.getElementById("grid");
const search = document.getElementById("search");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalDesc = document.getElementById("modal-desc");
const closeBtn = document.getElementById("close");
const tabAnimals = document.getElementById("tab-animals");
const tabPlants = document.getElementById("tab-plants");

function title(name) {
  return name
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function activeList() {
  return currentTab === "animals" ? ANIMALS : PLANTS;
}

function imageDir() {
  return currentTab === "animals" ? "images/" : "images/plants/";
}

function thumbDir() {
  return imageDir() + "thumbs/";
}

function render(filter) {
  const list = activeList();
  const q = (filter || "").trim().toLowerCase();
  const shown = list.filter((a) => a.name.toLowerCase().includes(q));
  grid.innerHTML = "";
  shown.forEach((item) => {
    const name = item.name;
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.setAttribute("aria-label", title(name));

    const img = document.createElement("img");
    img.src = thumbDir() + name + ".webp";
    img.alt = title(name);
    img.loading = "lazy";

    const label = document.createElement("span");
    label.textContent = title(name);

    card.appendChild(img);
    card.appendChild(label);
    card.addEventListener("click", () => openModal(item));
    grid.appendChild(card);
  });
  const label = currentTab === "animals" ? "animals" : "plants";
  count.textContent = shown.length + " of " + list.length + " " + label;
  empty.hidden = shown.length !== 0;
}

function openModal(item) {
  // Measure the scrollbar width BEFORE hiding it. On browsers that don't
  // support scrollbar-gutter, pad the body by that amount so the page
  // doesn't shift right when the scrollbar disappears.
  const supportsGutter = window.CSS && CSS.supports("scrollbar-gutter", "stable");
  const pad = supportsGutter ? "" : (window.innerWidth - document.documentElement.clientWidth) + "px";
  modalImg.src = imageDir() + item.name + ".webp";
  modalImg.alt = title(item.name);
  modalName.textContent = title(item.name);
  modalDesc.textContent = item.desc;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.body.style.paddingRight = pad;
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  document.body.style.paddingRight = "";
}

function switchTab(tab) {
  currentTab = tab;
  tabAnimals.classList.toggle("active", tab === "animals");
  tabPlants.classList.toggle("active", tab === "plants");
  tabAnimals.setAttribute("aria-selected", tab === "animals");
  tabPlants.setAttribute("aria-selected", tab === "plants");
  render(search.value);
}

tabAnimals.addEventListener("click", () => switchTab("animals"));
tabPlants.addEventListener("click", () => switchTab("plants"));
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});
search.addEventListener("input", () => render(search.value));

render("");
