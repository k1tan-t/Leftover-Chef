export interface Recipe {
  id: string;
  title: string;
  image: string;
  prepTime: string;
  cookTime: string;
  serves: string;
  tags: string[];
  usesYourIngredients: string[];
  alsoNeed: string[];
  description: string;
  steps: {
    number: number;
    title: string;
    description: string;
    image: string;
  }[];
  sustainabilityTip?: string;
  chefNotes?: {
    author: string;
    initials: string;
    avatarBg: string;
    time: string;
    note: string;
  }[];
}

export const SAMPLE_RECIPES: Recipe[] = [
  {
    id: "omelette",
    title: "Green Goddess Omelette",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAciUqP0MmRfTA-fpwFV9G0Vz0ffriGPgUO-TkIDXgkEkfpv--LEqsDkZwtRr-mccJs2Yv-VDvqh2vpBLVNR6dCykff5IgZOfBtb3-xA5TW2NVsVMJ2zqwjjXHJOk_55mUHmEANpqqeyQCelwZ7Jgb93t7hKTA865dF9XJWgiL-EScS_5H28BqP2-lhtzcwVFB_BseB1Qs9FGsKQc3aSp8EPeD22Q0jumPrmta6XYA1jZ3VerxIRMS2yAIJQX5xHAdNZl_75JsfZ7v6",
    prepTime: "5 mins",
    cookTime: "10 min",
    serves: "1 person",
    tags: ["Vegetarian", "Low Waste"],
    usesYourIngredients: ["Spinach", "Eggs"],
    alsoNeed: ["Milk", "Butter"],
    description: "A vibrant, nutrient-packed breakfast that rescues those wilting greens and leftover herbs at the back of your fridge.",
    steps: [
      {
        number: 1,
        title: "Whisk & Season",
        description: "Crack the eggs into a bowl. Add your sea salt, black pepper, and the chopped herbs. Whisk vigorously until the mixture is light and slightly frothy.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV2bNkwNDeEcOLHk14vDw5uXWEZED_cwey1CSIMyCEE3ysWs5M7u9hzqT-au7D6ZYBad2q21tvb7lvfuwQWGhFykC2i6L6ze88ZnIAtVEJ03KlXp2omKnZHDPB_BV3ZvsLz-_YSd3STPUejYUemlDZsm8xJMnMdcIeokBecoE_xuuUrGdRwa3iut5HbiGOaW0yAXubxi2W_HZren--HWXhvIKiyYh3jgDNqaWf3X9WCCZdX1mchxgyt0L19UKJVDFA_iK-KzgQOU4g"
      },
      {
        number: 2,
        title: "Sauté the Greens",
        description: "Heat butter in a non-stick pan over medium heat. Toss in the spinach or kale and sauté for 1-2 minutes until just wilted. This concentrates the flavor and removes excess moisture.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxkTapdsa-waJFhGmlxD0n6l8Lo8g5yvrhr7PLhu6-SuK0kOVlfBFe5MaqeHCvm_R7aaCc9fGWFVdGPLspAde709aYBSR8CYRSQma70XtsshDUEjczs9ZtOScGHB2qyYMg89Lb_5Jga68vqmJk6OcewEvIPs7_-16aYa1mwFib_kFF1-1FjrdYPjJC6amfYSQVC4Ji6ZdPlULnqp4D3hWoRdTp8aJTjp1H9zPTL8rGzDVyRIfoy1hoonEkIdni7yFXM_u1EU9FK05e"
      },
      {
        number: 3,
        title: "The Perfect Fold",
        description: "Pour the egg mixture over the greens. Let it set for 30 seconds, then gently lift the edges to let uncooked egg flow underneath. Once nearly set, add avocado and cheese, then fold in half.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVZP14_93maYDAlh4jRfJ87vcnLsi0Dnfve2BYp8VIFSAt7Rquhcgs7WkYZwLp7AVlNZ9jLFBL45ZjdxnV0ArElUDC4BdFO9seFCQZ9_Dg9H1kM0MKc0nXlaOj6jQMf6EtfhP32o9Pq9qG2rGrxTF9CMhmt33m4pz91KzU0tSfmCvhRt-oOu3o1XLK-rC6qln05Hr2Xnf4T_L-fzcixZqu1QXlRn5Hlxkh__fF6zCRYVTxwv6BtAWm_vrasq1KZVb1DR4I55gx2l_3"
      }
    ],
    sustainabilityTip: "Don't toss those eggshells! Crush them finely and sprinkle them in your garden or potted plants. They provide a vital calcium boost for your soil and help keep pests like snails away.",
    chefNotes: [
      {
        author: "Maya K.",
        initials: "MK",
        avatarBg: "bg-tertiary-container text-on-tertiary-container",
        time: "2 days ago",
        note: "I added some leftover roasted red peppers to this, and it was incredible! Such a versatile base."
      },
      {
        author: "James B.",
        initials: "JB",
        avatarBg: "bg-primary-container text-on-primary-container",
        time: "1 week ago",
        note: "Pro tip: use the avocado pit to grow a plant afterwards! Zero waste all the way."
      }
    ]
  },
  {
    id: "fried_rice",
    title: "Easy Fried Rice",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4Xdqc_VSVE3JaW4nzhBoNKbthyn9YftoMqmMB6aKGp3vAuAVU88UWtcqiejTPJFhdnHbt_JcKnALKf_bj2l9fU7FnCld9_8m4dNKqOkqllys1tq7cMJw9DZPE24rZOeugK4pMh3k9PJt5uV02GTyCPMjoMCmblVfwsveYvNsxhPIs6jp_RJAqoYyObo_R7DDVFwyPByJIJ9svjiuf5Z0bfJaxRqxjnr7Secn_pklVauHVlVa1Kx4rI_NHoi_W3P9G7org8wLsGPJY",
    prepTime: "5 mins",
    cookTime: "15 min",
    serves: "2 people",
    tags: ["Quick", "Dairy-Free"],
    usesYourIngredients: ["Leftover Rice", "Onion"],
    alsoNeed: ["Soy Sauce", "Garlic"],
    description: "The ultimate solution for leftover cold rice. Quick, savoury, and highly customizable with any extra vegetables in your drawer.",
    steps: [
      {
        number: 1,
        title: "Sauté Aromatics",
        description: "Heat a tablespoon of oil in a skillet or wok over medium-high heat. Add your diced onion and sauté for 2-3 minutes until soft and fragrant.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 2,
        title: "Toss Rice & Garlic",
        description: "Break apart the cold leftover rice with your hands, then add it to the skillet along with minced garlic. Stir-fry for 4-5 minutes, allowing grains to toast slightly.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 3,
        title: "Scramble Eggs & Season",
        description: "Push the rice to the outer edges of the pan to create a well in the center. Pour in two beaten eggs and scramble them until cooked. Stir everything together and season with soy sauce.",
        image: "https://images.unsplash.com/photo-1598449356475-b9f71db7d847?auto=format&fit=crop&q=80&w=600"
      }
    ],
    sustainabilityTip: "Cold, day-old leftover rice is actually much better for fried rice than freshly cooked rice! Fresh rice is too sticky and wet, whereas dry, cold rice absorbs seasonings beautifully without getting mushy.",
    chefNotes: [
      {
        author: "Julian S.",
        initials: "JS",
        avatarBg: "bg-[#2e150b] text-[#ffdbcf]",
        time: "3 days ago",
        note: "Adding a splash of balsamic or rice vinegar to the fried rice at the end really helps the old veggies pop and cuts through the oil!"
      }
    ]
  },
  {
    id: "pasta",
    title: "Creamy Spinach Pasta",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXu8mmsgLXwL4ValZ46WJoFBOjrcqoHS5CNiTK0Qa6OfndXD50jX3Y6BPx9cY0zIgn76XimOkBTqcMgwbN1wKc7b4B8nEyEBKHMH6W3s-aQsUB5BFBx4kBtv5nMg2wxw9uzckOtV4qVHL2817ucFzoQQ-xaDqDRMtxN5K0ISwlySWyOZqdtUEyNbNScis-s3c8ZyBlF0v0WEmVtpzAVZ-CK64tJkOLlp6P4DwqPzevHrHVDBPoRgHFJnyMyqqxE5Wh7uVV6cvxsUzsrY",
    prepTime: "5 mins",
    cookTime: "20 min",
    serves: "2 people",
    tags: ["Comfort Food", "Easy"],
    usesYourIngredients: ["Spinach", "Onion"],
    alsoNeed: ["Pasta", "Cream"],
    description: "An elegant pasta dish featuring a creamy parmesan sauce and generous amounts of wilted, seasoned fresh spinach.",
    steps: [
      {
        number: 1,
        title: "Boil Pasta",
        description: "Bring a large pot of salted water to a boil. Add penne pasta and cook until al dente. Drain, but make sure to reserve about a 1/4 cup of pasta cooking water.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 2,
        title: "Sauté & Wilt",
        description: "Heat olive oil in a large skillet. Add chopped onion and sauté for 3 minutes. Toss in the fresh spinach leaves and cook until they wilt and turn deep green.",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 3,
        title: "Combine & Create Cream Sauce",
        description: "Reduce heat to low. Pour in heavy cream and splash of reserved pasta water. Stir in cooked pasta, fold to coat, and garnish with black pepper and grated parmesan.",
        image: "https://images.unsplash.com/photo-1621996346565-e3bb64d0be5e?auto=format&fit=crop&q=80&w=600"
      }
    ],
    sustainabilityTip: "Got heavy cream that's about to turn? Or sour cream, cream cheese, or even coconut milk? Any of these can be substituted in this pasta to save them from being thrown away!",
    chefNotes: [
      {
        author: "Emily R.",
        initials: "ER",
        avatarBg: "bg-amber-100 text-amber-800",
        time: "Yesterday",
        note: "I added a pinch of nutmeg and some leftover lemon zest. It absolutely lifted the cream sauce!"
      }
    ]
  },
  {
    id: "frittata",
    title: "Crispy Scraps Frittata",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=600",
    prepTime: "10 mins",
    cookTime: "15 mins",
    serves: "2 people",
    tags: ["Vegetarian", "Quick", "Low Waste"],
    usesYourIngredients: ["Eggs", "Spinach", "Onion"],
    alsoNeed: ["Cheese", "Olive Oil", "Herbs"],
    description: "The ultimate pan-sear masterpiece to sweep up any roasted veggies, meats, and cheese scraps remaining from the week.",
    steps: [
      {
        number: 1,
        title: "Sauté the Scraps",
        description: "Heat oil in an oven-safe skillet. Toss in your leftover onion, spinach, or other veggie scraps. Sauté for 3-4 minutes until softened and hot.",
        image: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 2,
        title: "Pour in Egg Mixture",
        description: "Whisk 5-6 eggs with a splash of milk or cream, salt, and pepper. Pour directly over your sautéed veggie scraps and tilt the pan to distribute evenly.",
        image: "https://images.unsplash.com/photo-1598449356475-b9f71db7d847?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 3,
        title: "Bake or Broil",
        description: "Sprinkle any cheese scraps on top. Cook on medium heat until the edges are set, then transfer to a broiler for 2-3 minutes until golden brown and puffed.",
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=600"
      }
    ],
    sustainabilityTip: "Frittatas are highly forgiving. You can use literally any leftover vegetable, cooked potato slices, or bits of protein. If you have some wilted parsley, chop it up and throw it in!",
    chefNotes: [
      {
        author: "Julian S.",
        initials: "JS",
        avatarBg: "bg-[#2e150b] text-[#ffdbcf]",
        time: "3 days ago",
        note: "This is my absolute favorite Sunday evening routine. Empty the fridge, fill the belly!"
      }
    ]
  },
  {
    id: "apple_bake",
    title: "Stale Bread Apple Bake",
    image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=600",
    prepTime: "15 mins",
    cookTime: "30 mins",
    serves: "4 people",
    tags: ["Dessert", "Comfort Food", "Sweet"],
    usesYourIngredients: ["Onion"], // Placeholder or fallback
    alsoNeed: ["Stale Bread", "Apples", "Cinnamon", "Sugar", "Milk", "Eggs"],
    description: "Rescue hardened baguette slices or dry bread rolls and convert them into a warm, custardy apple pudding.",
    steps: [
      {
        number: 1,
        title: "Tear and Soak",
        description: "Cut or tear your stale bread into bite-sized cubes. Soak them in a mixture of whisked milk, eggs, cinnamon, and a touch of brown sugar for 10 minutes.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 2,
        title: "Layer with Apple Scraps",
        description: "Core and slice any soft or bruised apples. Toss them in sugar and cinnamon, then layer them alternately with the soaked bread pieces in a baking dish.",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&q=80&w=600"
      },
      {
        number: 3,
        title: "Bake until Custardy",
        description: "Bake at 350°F (175°C) for 30 minutes until the top is crispy and brown, and the center is set into a delicious hot bread-and-butter style pudding.",
        image: "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=600"
      }
    ],
    sustainabilityTip: "Bruised or soft apples actually bake better than crisp ones, because their cellular walls have weakened, meaning they caramelize much faster and sweeter!",
    chefNotes: [
      {
        author: "Julian S.",
        initials: "JS",
        avatarBg: "bg-[#2e150b] text-[#ffdbcf]",
        time: "5 days ago",
        note: "I sprinkle some crushed walnuts on top for a delightful crunch. Zero crumbs left over!"
      }
    ]
  }
];

export const DECORATIVE_IMAGES = {
  spinachTomatoes: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdL_1xUVTAKewiRF2feHAQWVxrm_4RB6rLG8cJbFchmbyVGMO49iO_tm91SffqJKcKT521N7u27oUKyaUUBIwWd1QtCzd2kbozopIHPqIXgj2BdzTHc-SuqctUbMuURC7Mi7yTTfSBfPmy5r-jlq1zw8cseT46_eyU3F4rm8vAiAEg_47LBT8GOGhn3nuonOYbrSv8IzZiu7SoIgKv-lxqTU6dByXysuG5o-PJP_sudgd82PZs1PRzbikSI573pGs4xkSeyzitt_6E",
  eggs: "https://lh3.googleusercontent.com/aida-public/AB6AXuApE-xssj7j3Oix_1zkdkqPb-8jTkODOi7IlbG_FoUmvTZJYAoy5wDMinYrlEdRTZd9bs0VFFIeDy_CfBeLHcVWxwYzDKSah3I56Sa9FNej0IynV3VHrGv_L0SXQUaaXpjvPvvGLd0ZXjH04-Sf9KqYKQai9qvwhjaVpuOoHZxqnJaRSha5vF3L3QRQ0vUbACX0c5ozw4EfI02f197it4rsCGRHnZ-nbHX7wwkV-Kj1t9YoW555RLNi6KPLmTvU5B0YtPIR4kCTkbPE",
  pastaShapes: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_CaX3-2-SMkkJvO2aUNSGqfN_eKvhrdYD3ii4ykfUTwljigmddRU35mUnR_fnyPp27a8zjjzgHistFWZrMLECeHJwa08yAEGkrNxG1prprF0perQ_UxRLS_NRlL_wmMpXoJRPvxSUCAGCIbSidDIttxiGl04t90a6lkbOSzQde4NE9ghdsrO8qLZBL7Rcwto4rXHoVI9aXKGm7YGT7ywOqjHAqRMy2QvHcvpwtMMZIvBnlRTZ19XYwY61yEE0ka--_vzSC2omtEtX",
  saladBowl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYHYZik_6MepHrW2HXB0ffTI6z0Ep9qpeZC5x8IhXWaets7J8d2IbXMquNB7xyCKhBfhyfr0NYTBg3pxGy6l575SqzuoSNkjGcuKHq_vHaZKLk4HjWGCbKWh68H-G-GRw3HwYgsR9eQw5Z4xIuTrbIKd6Z2i3kl8hA7l6DnAUqZfSo7JTmY3djsqbNBQj_-C9mAZxUbp6mZ4V0LMX2HMWzIBdokynXSymwilmfzwWKmvvq6iGxWdQBBiJZ5SJHKYeC6Z5qC_YWunJF"
};
