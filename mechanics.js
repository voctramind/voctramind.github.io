/* VoctraMind — Backbones architecture-family ladder. */
const families = [
  {
    title: "Convolutional Neural Networks",
    subtitle: "Learning through spatial and local patterns",
    description: "Convolutions, receptive fields, feature maps, efficient operators and the evolution of CNN design.",
    href: "Backbones/CNNs/cnns_landing/index.html"
  },
  {
    title: "ResNets",
    subtitle: "Learning through spatial and local patterns",
    description: "Convolutions, receptive fields, feature maps, efficient operators and the evolution of CNN design.",
    href: "Backbones/CNNs/index.html"
  },
  
  {
    title: "Recurrent Neural Networks",
    subtitle: "Learning through sequential state and recurrence",
    description: "RNNs, LSTMs, GRUs, temporal state, sequence processing and recurrent computation.",
    href: "Backbones/RNNs/index.html"
  },
  {
    title: "Transformers",
    subtitle: "Learning through attention and contextual interactions",
    description: "Self-attention, positional information, feed-forward blocks, scaling and modern Transformer variants.",
    href: "Backbones/Transformers/index.html"
  },
  {
    title: "State Space Models",
    subtitle: "Modelling sequences through structured state dynamics",
    description: "Structured state-space layers, selective dynamics, efficient sequence modelling and SSM families.",
    href: "Backbones/Mamba/mamba.html"
  },
  {
    title: "Graph Neural Networks",
    subtitle: "Learning through relationships and message passing",
    description: "Graph structure, neighborhood aggregation, message passing, graph pooling and expressive power.",
    href: "Backbones/GNNs/index.html"
  },
  {
    title: "MLP Architectures",
    subtitle: "Learning through compositions of learned transformations",
    description: "From multilayer perceptrons to modern channel-mixing, token-mixing and all-MLP designs.",
    href: "Backbones/MLPs/index.html"
  },
  {
    title: "Hybrid Architectures",
    subtitle: "Combining architectural principles",
    description: "Explore designs that integrate attention, convolution, recurrence, state-space layers and other complementary mechanisms.",
    href: "Backbones/Hybrids/index.html"
  }
];

const pathContainer = document.getElementById("backbonesPath");

function renderPath() {
  pathContainer.innerHTML = "";
  families.forEach((family, index) => {
    const side = index % 2 === 0 ? "left" : "right";
    const slot = document.createElement("div");
    slot.className = `la-step-slot ${side}`;

    const link = document.createElement("a");
    link.className = "la-step";
    link.href = family.href;
    link.setAttribute("aria-label", `Explore ${family.title}`);
    link.title = family.description;

    const number = document.createElement("span");
    number.className = "la-step-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const copy = document.createElement("span");
    copy.className = "la-step-copy";
    const title = document.createElement("span");
    title.className = "la-step-title";
    title.textContent = family.title;
    const subtitle = document.createElement("span");
    subtitle.className = "la-step-subtitle";
    subtitle.textContent = family.subtitle;
    copy.append(title, subtitle);

    const mark = document.createElement("span");
    mark.className = "la-step-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "↗";

    link.append(number, copy, mark);
    slot.appendChild(link);
    pathContainer.appendChild(slot);
  });
}
renderPath();
