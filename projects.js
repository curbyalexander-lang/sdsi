/*
  SDSI SHOWCASE PROJECTS
  ----------------------
  To add a project:
    1. Make a folder in /projects with a short name, e.g. projects/my-new-game/
    2. Put the student's simulation in that folder and name it index.html
    3. Put a screenshot in the same folder named thumbnail.jpg (16:10 works best)
    4. Copy one of the entries below, paste it at the END of the list, and change the details.
       "id" must match the folder name. Keep the commas between entries.
  The Showcase page, the home page, and the project pages all update automatically.

  lens must be one of: "History", "Civics & government", "Politics", "Economics", "Geography"

  "rule" (optional) puts one of the project's rules on the home page's rule card.
*/
window.SDSI_PROJECTS = [
  {
    id: "the-hungry-season",
    title: "The Hungry Season",
    designer: "Patrick Burke",
    lens: "History",
    cohort: "Fall 2026",
    setting: "Skibbereen, County Cork, Ireland, October 1846 to January 1848",
    role: "Pádraig Sands, head of a fictional cottier family of five",
    question: "Was the Great Hunger a natural disaster, or did British government decisions turn a crop failure into a catastrophe for Irish families?",
    summary: "Guide a cottier family through seven seasons of the Great Famine in West Cork. Each choice, from selling the oats for rent to the public works, the soup kitchen, the workhouse, or emigration, runs on a rule tied to British relief policy, while a ticker tracks food shipped out of Ireland.",
    gameType: "Turn-based decisions with meters, odds shown",
    playTime: "10 to 15 minutes",
    audience: "8th-grade U.S. history (immigration)",
    rules: [
      "Selling food to pay the rent",
      "Holding back the rent",
      "The public works",
      "The soup kitchen",
      "The soup kitchens close",
      "The Gregory clause (quarter-acre clause)",
      "The workhouse",
      "Emigration",
      "Charity arrives",
      "Leaving Ireland (food exports)"
    ],
    leftOut: "Focuses on one family in West Cork, one of the worst-hit areas. Treats all landlords alike, simplifies food and health into meters, and keeps London politics offstage.",
    voices: "The starving poor left few written records, especially Irish-speaking families, women, children, and landless laborers. The game uses folklore collected from older people by Irish schoolchildren in 1937–39 and eyewitness accounts.",
    rule: {
      ifThen: ["the family applies for Poor Law relief while holding more than a quarter acre of land", "relief is refused unless the family gives up its land"],
      claim: "The Gregory clause forced starving families to choose between food and their land, and landlords used it to clear tenants.",
      evidence: "House of Commons debate on the Quarter-Acre Clause, 9 March 1848 (Hansard); Encyclopedia of Irish History and Culture",
      confidence: "High"
    }
  },
  {
    id: "orders-to-busan",
    title: "Orders to Busan, 1950",
    designer: "Caleb Syna",
    lens: "History",
    cohort: "Fall 2026",
    setting: "The United States and Camp Hialeah near Busan, Korea, 1950",
    role: "An 18-year-old American man who has just been drafted",
    question: "How were young American men affected by the Korean War?",
    summary: "Answer a 1950 draft notice, then serve guard duty at Camp Hialeah near Busan. Patrol outside the fence, stand watch, play cards with your squad, and share food with displaced Koreans until you have served enough turns to ship home.",
    gameType: "Branching story with chance events",
    playTime: "About 5 minutes",
    rules: [
      "Refusing or evading the draft",
      "Going on patrol",
      "Playing cards with squadmates",
      "Engaging a threat on patrol",
      "Feeding displaced South Koreans"
    ],
    voices: "North Koreans. Their views were deeply unpopular during the war and are still largely discouraged or ignored.",
    rule: {
      ifThen: ["the player refuses or evades the draft", "he is questioned by law enforcement and given a choice: enlist or be sent to prison"],
      claim: "Draft evaders were often threatened with prison, but the government usually offered one last chance to enlist. Those who refused outright faced months to years in prison.",
      evidence: "Voluntown Peace Trust, “Conscientious Objection to War in Korea, Then and Now”",
      confidence: "High"
    }
  },
  {
    id: "three-faiths-one-port",
    title: "Three Faiths, One Port: A Life in Palermo",
    designer: "Philip",
    lens: "History",
    cohort: "Fall 2026",
    setting: "Palermo, Sicily, from 1190, under Frederick II",
    role: "A Palermo resident born in 1190, who is Latin Christian, Jewish, or Muslim (the player chooses)",
    question: "How did Muslim, Christian, and Jewish communities cooperate and come into conflict in Frederick II's Sicily?",
    summary: "Live one life in Palermo, from birth in 1190 to death. Your faith decides which work, courts, and marriages are open to you. Trade across faiths, face the blue-coat law or the forced move to Lucera, and decide whether to convert.",
    gameType: "Life simulation with four meters, odds shown",
    playTime: "10 to 15 minutes",
    rules: [
      "The blue coat (Jewish residents in public)",
      "Relocation to Lucera (Muslim residents)",
      "Trade across faiths and the royal port tax",
      "Courts separated by religion",
      "Conversion"
    ],
    leftOut: "Global politics, papal schisms, and changes of kings or popes, so the game stays focused on Sicily.",
    rule: {
      ifThen: ["the player is Jewish and goes out in public", "they must wear the blue coat (or a blue stripe) or risk a fine"],
      claim: "The law marked Jews as separate from Christians.",
      evidence: "Encyclopedia.com, “Frederick II Hohenstaufen”",
      confidence: "Medium"
    }
  },
  {
    id: "the-investigator",
    title: "The Investigator: Child Labor, 1900–1930",
    designer: "Amberly Martinez",
    lens: "History",
    cohort: "Fall 2026",
    setting: "Canneries, factories, and fields across the United States, 1900 to 1938",
    role: "Lewis W. Hine, undercover investigator for the National Child Labor Committee",
    question: "How did industrialization affect American society and change people's way of living, including where they lived, worked, and their daily life?",
    summary: "Go undercover as photographer Lewis Hine. Interview child workers and their families, photograph work sites, and take your evidence to Congress, from the Keating-Owen Act of 1916 to the Fair Labor Standards Act of 1938. Library of Congress photographs serve as evidence throughout.",
    gameType: "Investigation with evidence collection, odds shown",
    playTime: "10 to 15 minutes",
    rules: [
      "The canneries",
      "The shrimp factory",
      "The oyster shucking company",
      "The berry fields",
      "Going to Congress",
      "Trying again",
      "Taking photographs",
      "Collecting more evidence"
    ],
    leftOut: "Simplifies how the child labor laws passed, which was a complicated process, and simplifies the children's work for easier gameplay.",
    rule: {
      ifThen: ["the player visits the shrimp factory and asks 5-year-old Manuel how he came to work there", "an employer runs the player out before Manuel can answer"],
      claim: "Employers knew committees were working to end child labor, so they protected their business by running out anyone who came to investigate.",
      evidence: "VCU Social Welfare History Project, “The American Era of Child Labor”; Library of Congress photograph",
      confidence: "Medium"
    }
  },
  {
    id: "grapes-of-wrath",
    title: "The Grapes of Wrath: The Trail to California",
    designer: "Curby Alexander",
    lens: "History",
    cohort: "Fall 2026",
    setting: "Route 66, 1938",
    role: "The Joad Family",
    question: "What forces — economic, political, and social — shaped the experience of Dust Bowl migrants, and how did those forces limit their choices?",
    summary: "The Grapes of Wrath Trail is an Oregon Trail-style survival game based on John Steinbeck's novel, where the player leads the Joad family on a 1,600-mile journey from Oklahoma to California along Route 66 during the Dust Bowl. Players manage food, gas, truck health, morale, and money while facing random hardships, scripted story events from the novel, and branching moral choices — like whether to share scarce food with hungry children or take scab wages during a strike. Along the way, family members can fall ill, die, or be arrested, and the player must find work and make difficult decisions to keep the family together and moving west.",
    gameType: "Branching scenarios",
    playTime: "10 to 15 minutes",
    rules: [
      "The pace",
      "Finding work",
      "Preserving resources",
      "Helping others",
      "Stay alive",
      "Make it to California",
    ],
    leftOut: "Simplifies the hardships families faced when traveling across Route 66 and trying to make ends meet.",
    rule: {
      ifThen: ["the player chooses to help a stranger by giving him food", "family resources are depleted more quickly but morale is boosted"],
      claim: "Families traveling to California had to help each other because everyone was poor and in need of help, but it came at a cost.",
      evidence: "The Grapes of Wrath by John Steinbeck",
      confidence: "Medium"
    }
  }
];
