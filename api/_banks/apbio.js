// Offline fallback for the AP Bio deck (Unit 6, Ch 16 start: DNA as genetic material).
// Live set: https://royceai.com/tutor/drill/apbio.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "apbio",
 "title": "AP Biology — Unit 6 Gene Expression and Regulation",
 "generated": "2026-12-16",
 "source": "Teacher's Ch 16 deck slides 1-34 (Griffith, Avery, Hershey-Chase, Chargaff, Watson-Crick, Meselson-Stahl) plus Carter's own priority list 2026-12-16.",
 "courses": [
  "AP Biology"
 ],
 "sets": [
  {
   "set": 1,
   "generated": "2026-12-16",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Capsule",
     "stem": "Which statement correctly describes the capsule and its role in bacterial virulence?",
     "options": [
      "It is a protective coating around pathogenic bacteria that helps them evade clearance",
      "It is a protective coating around harmless bacteria that helps them evade clearance",
      "It is a structure that makes bacteria harmless by keeping the immune system out",
      "It is a structure that kills bacteria by breaking down the bacterial cell wall"
     ],
     "answer": "A",
     "why": "The S strain is pathogenic because its protein/polysaccharide capsule protects it from the host immune system.",
     "option_words": [
      13,
      13,
      14,
      14
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Pathogenic",
     "stem": "Which term correctly describes the S strain and the R strain of the bacterium?",
     "options": [
      "S is non-pathogenic and harmless; R is pathogenic and harmful",
      "S is pathogenic and harmful; R is non-pathogenic and harmless",
      "S is pathogenic and harmful; R is pathogenic but harmless",
      "S is non-pathogenic but harmful; R is non-pathogenic and harmless"
     ],
     "answer": "B",
     "why": "Pathogenic means disease-causing: S carries the capsule and kills the mouse, while R has none and does not.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Griffith experiment",
     "stem": "Which injection of Griffith's experiment killed the mouse how did it kill it?",
     "options": [
      "Heat-killed S plus living R, because the heat-killed S cells revived",
      "Living R alone, because the R cells gained a capsule in the mouse",
      "Heat-killed S plus living R, because the R cells were transformed",
      "Heat-killed S alone, because dead S cells still carry active toxin"
     ],
     "answer": "C",
     "why": "Transformation: the transforming factor from the dead S cells entered the living R cells and made them pathogenic.",
     "option_words": [
      11,
      13,
      11,
      11
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Griffith purpose",
     "stem": "What did Griffith's experiment demonstrate about the genetic material?",
     "options": [
      "The transforming factor is DNA, moving between cells",
      "Bacteria reproduce only after cells are heat treated",
      "Mouse immune systems always kill a harmless bacterium",
      "A transforming factor moves from cell to cell"
     ],
     "answer": "D",
     "why": "Griffith showed transformation happens, but he did not identify the substance; Avery, McCarty and MacLeod later showed it was DNA.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "Avery",
     "stem": "Which group identified the transforming substance as DNA?",
     "options": [
      "Avery, McCarty and MacLeod",
      "Watson and Crick's group",
      "Hershey and Chase's group",
      "Meselson and Stahl's group"
     ],
     "answer": "A",
     "why": "Avery, McCarty and MacLeod repeated the transformation work with purified fractions and found the activity was DNA.",
     "option_words": [
      4,
      4,
      4,
      4
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "Hershey-Chase labels",
     "stem": "Which radioactive isotope did Hershey and Chase use to label the phage protein?",
     "options": [
      "Phosphorus 32, attaching to the phosphate groups in DNA",
      "Sulfur 35, attaching to amino acids in the coat",
      "Nitrogen 15, attaching to the bases inside the DNA",
      "Carbon 14, attaching to the sugars in both molecules"
     ],
     "answer": "B",
     "why": "Sulfur is found in the amino acids of the phage coat but not in DNA, so 35S marked the protein.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Hershey-Chase result",
     "stem": "After agitation and centrifugation, where were the 35S and 32P found?",
     "options": [
      "35S in the pellet, 32P in the liquid above the cells",
      "Both in the pellet, showing the proteins entered cells",
      "35S in the liquid, 32P in the pellet with cells",
      "Both in the liquid, showing no material entered cells"
     ],
     "answer": "C",
     "why": "The protein coat stayed in the liquid while the labelled DNA entered the bacteria and ended up in the pellet.",
     "option_words": [
      11,
      9,
      10,
      9
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Chargaff rules",
     "stem": "In a DNA sample 30% of the bases are adenine. What are the percentages of thymine, guanine and cytosine?",
     "options": [
      "T = 20%, G = 30%, C = 20%",
      "T = 30%, G = 30%, C = 10%",
      "T = 30%, G = 20%, C = 30%",
      "T = 30%, G = 20%, C = 20%"
     ],
     "answer": "D",
     "why": "Chargaff's rules: A = T and G = C, so the remaining 40% splits equally between G and C at 20% each.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Chargaff rules",
     "stem": "Which statement is one of Chargaff's rules for DNA composition?",
     "options": [
      "The percentage of adenine equals the percentage of thymine",
      "The percentage of adenine equals the percentage of guanine",
      "The percentage of thymine equals the percentage of cytosine",
      "The percentage of guanine equals the percentage of thymine"
     ],
     "answer": "A",
     "why": "In any species %A = %T and %G = %C, while the overall composition varies from one species to the next.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "Purines",
     "stem": "Which pair of bases are the purines with double-ring structures?",
     "options": [
      "Thymine and cytosine",
      "Adenine and guanine",
      "Adenine and thymine",
      "Guanine and cytosine"
     ],
     "answer": "B",
     "why": "Purines are A and G, the larger double-ring bases; pyrimidines are T and C, the single-ring bases.",
     "option_words": [
      3,
      3,
      3,
      3
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Pairing width",
     "stem": "Why must a purine pair with a pyrimidine across the double helix?",
     "options": [
      "That pairing gives the narrowest helix with the most hydrogen bonds",
      "That pairing keeps the bases on the outside of the sugar backbone",
      "That pairing gives the uniform helix width the X-ray data showed",
      "That pairing stops the strands from running in opposite directions"
     ],
     "answer": "C",
     "why": "Purine plus purine is too wide and pyrimidine plus pyrimidine too narrow, so one of each gives the correct diameter.",
     "option_words": [
      11,
      12,
      11,
      10
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Hydrogen bonds",
     "stem": "How many hydrogen bonds form between a pair of adenine and thymine bases?",
     "options": [
      "Three hydrogen bonds, which weaker than the G and C pair",
      "Two hydrogen bonds, which stronger than the G and C pair",
      "Three hydrogen bonds, which stronger than the G and C pair",
      "Two hydrogen bonds, which weaker than the G and C pair"
     ],
     "answer": "D",
     "why": "A–T pairs have two hydrogen bonds while G–C pairs have three, which is why a GC pair holds together more strongly.",
     "option_words": [
      11,
      11,
      11,
      11
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Watson-Crick model",
     "stem": "Which description matches the Watson and Crick model of DNA?",
     "options": [
      "Two antiparallel backbones outside with complementary bases paired inside",
      "Two parallel backbones outside with identical bases paired inside",
      "One long helix with the bases attached to the outside of it",
      "Two antiparallel backbones inside with the bases pointing outward"
     ],
     "answer": "A",
     "why": "The model has sugar-phosphate backbones on the outside running in opposite directions and bases paired in the interior.",
     "option_words": [
      9,
      9,
      12,
      9
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Photo 51",
     "stem": "Which researcher produced the X-ray image known as Photo 51 of DNA?",
     "options": [
      "Maurice Wilkins, who used X-ray diffraction too",
      "Rosalind Franklin, who used X-ray diffraction",
      "James Watson, who built models from density data",
      "Francis Crick, who built models from density data"
     ],
     "answer": "B",
     "why": "Franklin's X-ray diffraction photograph showed the helical form and the 0.34 nm spacing of the bases.",
     "option_words": [
      7,
      6,
      8,
      8
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Semiconservative",
     "stem": "What does the semiconservative model predict about each daughter molecule?",
     "options": [
      "Each daughter has two new strands and no old",
      "Each daughter has half of each strand mixed up",
      "Each daughter keeps one old and one new",
      "Each daughter has both old strands rejoined"
     ],
     "answer": "C",
     "why": "The original double helix unwinds and each old strand acts as a template for one new complementary strand.",
     "option_words": [
      9,
      9,
      8,
      7
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Models named",
     "stem": "Which are the three competing models of DNA replication?",
     "options": [
      "Conservative, semiconservative and reciprocal",
      "Conservative, dispersive and translocational",
      "Semiconservative, dispersive and replicative",
      "Conservative, semiconservative and dispersive"
     ],
     "answer": "D",
     "why": "The three models are conservative where the original stays intact, semiconservative with one old strand each, and dispersive with mixed strands.",
     "option_words": [
      4,
      4,
      4,
      4
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Meselson-Stahl method",
     "stem": "Which isotope pair did Meselson and Stahl use in their replication experiment?",
     "options": [
      "Heavy nitrogen 15 followed by light nitrogen 14",
      "Heavy sulfur 35 followed by light phosphorus 32",
      "Heavy carbon 14 followed by light nitrogen 15",
      "Heavy phosphorus 32 followed by light sulfur 35"
     ],
     "answer": "A",
     "why": "Bacteria were grown in 15N first, which made their DNA heavy, then transferred to 14N so new strands would be light.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "Meselson-Stahl 1",
     "stem": "After the first replication round, Meselson and Stahl saw one band. What did that rule out?",
     "options": [
      "The semiconservative model, which would have given two separate bands",
      "The conservative model, which would have given two separate bands",
      "The dispersive model, which would have given two separate bands",
      "The dispersive model, which would have given a single light band"
     ],
     "answer": "B",
     "why": "A single intermediate-density band means every molecule has one old and one new strand, which rules out the conservative model.",
     "option_words": [
      10,
      10,
      10,
      11
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Meselson-Stahl 2",
     "stem": "After the second replication round, they saw two bands. What did that rule out?",
     "options": [
      "The conservative model, predicting one band",
      "The semiconservative model, predicting one band",
      "The dispersive model, predicting one band",
      "The conservative model, predicting three bands"
     ],
     "answer": "C",
     "why": "The dispersive model predicts all molecules stay mixed at one density, so the light band after round two rules it out.",
     "option_words": [
      6,
      6,
      6,
      6
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Replication template",
     "stem": "What is the basic principle that lets one DNA strand build its partner?",
     "options": [
      "The two strands are identical, so each can act as a template",
      "The two strands are unrelated, so each must be copied from scratch",
      "The two strands are single, so each must be doubled before copying",
      "The two strands are complementary, so each can act as a template"
     ],
     "answer": "D",
     "why": "Because A pairs with T and G pairs with C, the sequence of one strand specifies the sequence of its new partner.",
     "option_words": [
      12,
      12,
      12,
      12
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Antiparallel",
     "stem": "What does the term antiparallel mean for the two DNA strands?",
     "options": [
      "The two strands run in opposite directions from 5' to 3'",
      "The two strands run in the same direction from 5' to 3'",
      "The two strands wind in opposite handed helices at once",
      "The two strands are joined in the middle by the phosphate groups"
     ],
     "answer": "A",
     "why": "Each backbone has a 5' end and a 3' end, and the two strands lie in opposite orientations along the helix.",
     "option_words": [
      11,
      12,
      10,
      12
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Bonds in DNA",
     "stem": "What holds the two strands of DNA together and where is it located?",
     "options": [
      "Covalent bonds between paired bases on the inside",
      "Hydrogen bonds between paired bases on the inside",
      "Hydrogen bonds between the backbones on the outside",
      "Covalent bonds between the backbones on the outside"
     ],
     "answer": "B",
     "why": "The bases pair by hydrogen bonds in the interior, while covalent bonds hold each sugar-phosphate backbone together.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Nucleotide parts",
     "stem": "Which three components make up one DNA nucleotide?",
     "options": [
      "A nitrogenous base, an amino acid and a phosphate group",
      "A nitrogenous base, a sugar and a sulfur group",
      "A nitrogenous base, a sugar and a phosphate group",
      "A fatty acid, a sugar and a phosphate group"
     ],
     "answer": "C",
     "why": "Each nucleotide is a base attached to deoxyribose sugar and a phosphate group, and those units form the polymer.",
     "option_words": [
      10,
      9,
      9,
      9
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Replication outcome",
     "stem": "Why does the Meselson and Stahl result support the semiconservative model?",
     "options": [
      "The intermediate band shows each new molecule keeps both old strands",
      "The two bands show each new molecule is made of only new strands",
      "The two bands show the old strands never separate at all",
      "The intermediate band shows each new molecule keeps one old strand"
     ],
     "answer": "D",
     "why": "One old plus one new strand gives the intermediate density, and a one to one split of the strands gives the light band in round two.",
     "option_words": [
      11,
      13,
      11,
      11
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Griffith inference",
     "stem": "Heat-killed S cells did not kill the mouse in Griffith's experiment. What does that show?",
     "options": [
      "Dead S cells alone cannot cause the disease without living cells",
      "Dead S cells always lose their capsule, so the mouse survives",
      "Dead S cells were never pathogenic even when they were alive",
      "Dead S cells had their DNA destroyed by the heat treatment"
     ],
     "answer": "A",
     "why": "The heat-killed S cells were harmless on their own, but with living R cells they transferred the ability to be pathogenic.",
     "option_words": [
      11,
      11,
      11,
      11
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Which isotope shows",
     "stem": "Why did Hershey and Chase use phosphorus 32 to label the DNA?",
     "options": [
      "DNA contains amino acids and protein contains almost none",
      "DNA contains phosphate groups and protein contains almost none",
      "DNA contains sulfur atoms and protein contains almost none",
      "DNA contains nitrogen bases and protein contains almost none"
     ],
     "answer": "B",
     "why": "Phosphorus is concentrated in the phosphate groups of DNA, so 32P labels DNA, while sulfur labels the protein coat.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Experimental logic",
     "stem": "In the transformation experiment, why did the final mixture produce living S cells?",
     "options": [
      "The heat resurrected the dead S cells inside the mouse body",
      "The living R cells fused with the dead S cells to become S",
      "The living R cells took up DNA and began making the capsule",
      "The mouse's immune system built a capsule around the R cells"
     ],
     "answer": "C",
     "why": "Transformation changes genotype and phenotype because the living cells assimilate foreign DNA, so they now make S-type capsules.",
     "option_words": [
      11,
      13,
      12,
      11
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Replication start",
     "stem": "What happens to the parental DNA molecule at the start of replication?",
     "options": [
      "It splits into separate nucleotides first",
      "It stays intact while a new helix is built",
      "It condenses into a denser structure first",
      "It unwinds so its strands act as templates"
     ],
     "answer": "D",
     "why": "The parent unwinds so each complementary strand can be read as a template for a new strand; that is why the model is semiconservative.",
     "option_words": [
      6,
      9,
      7,
      8
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Base pairing rule",
     "stem": "Which base pairing is correct for the Watson and Crick model?",
     "options": [
      "Adenine pairs with thymine and guanine pairs with cytosine",
      "Adenine pairs with guanine and thymine pairs with cytosine",
      "Adenine pairs with cytosine and guanine pairs with thymine",
      "Adenine pairs with adenine and thymine pairs with thymine"
     ],
     "answer": "A",
     "why": "The model has A–T and G–C pairing, which keeps a purine paired with a pyrimidine and gives a constant helix width.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Two bonds or three",
     "stem": "A DNA region is rich in G and C pairs. How does that affect its stability?",
     "options": [
      "Less stable, because GC pairs have two hydrogen bonds only",
      "More stable, because GC pairs have three hydrogen bonds",
      "More stable, because GU pairs have two hydrogen bonds only",
      "Less stable, because GC pairs have three hydrogen bonds"
     ],
     "answer": "B",
     "why": "G–C pairs have three hydrogen bonds compared with two in A–T, so GC-rich DNA is harder to separate.",
     "option_words": [
      10,
      9,
      10,
      9
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Which model",
     "stem": "A scientist proposes each new DNA molecule keeps both original strands. Which model is that?",
     "options": [
      "The semiconservative model, ruled out in round one",
      "The dispersive model, ruled out in round one",
      "The conservative model, ruled out in round one",
      "The replicative model, ruled out in round two"
     ],
     "answer": "C",
     "why": "The conservative model predicts the original molecule stays intact and a separate new helix is made, which the single intermediate band rules out.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Franklin evidence",
     "stem": "The X-ray images produced by Franklin let Watson deduce which of the following?",
     "options": [
      "The exact sequence of bases in the chromosome",
      "The three dimensional shape of the sugar molecule",
      "The number of genes that each chromosome carries",
      "The width of the helix and base spacing"
     ],
     "answer": "D",
     "why": "The diffraction images showed the helical pattern, the 0.34 nm spacing and the 2 nm width of the molecule.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Purpose wording",
     "stem": "What was the purpose of Meselson and Stahl's experiment?",
     "options": [
      "To test whether DNA replication is semiconservative",
      "To test whether DNA replication is conservative",
      "To show that DNA is composed of two strands only",
      "To measure the density of the bacterial chromosome"
     ],
     "answer": "A",
     "why": "The experiment tested the three models and the data supported the semiconservative model.",
     "option_words": [
      7,
      7,
      10,
      8
     ]
    }
   ],
   "answer_balance": {
    "A": 9,
    "B": 8,
    "C": 8,
    "D": 8
   }
  }
 ],
 "questions": [
  {
   "n": 1,
   "course": "AP Biology",
   "unit": "Capsule",
   "stem": "Which statement correctly describes the capsule and its role in bacterial virulence?",
   "options": [
    "It is a protective coating around pathogenic bacteria that helps them evade clearance",
    "It is a protective coating around harmless bacteria that helps them evade clearance",
    "It is a structure that makes bacteria harmless by keeping the immune system out",
    "It is a structure that kills bacteria by breaking down the bacterial cell wall"
   ],
   "answer": "A",
   "why": "The S strain is pathogenic because its protein/polysaccharide capsule protects it from the host immune system.",
   "option_words": [
    13,
    13,
    14,
    14
   ]
  },
  {
   "n": 2,
   "course": "AP Biology",
   "unit": "Pathogenic",
   "stem": "Which term correctly describes the S strain and the R strain of the bacterium?",
   "options": [
    "S is non-pathogenic and harmless; R is pathogenic and harmful",
    "S is pathogenic and harmful; R is non-pathogenic and harmless",
    "S is pathogenic and harmful; R is pathogenic but harmless",
    "S is non-pathogenic but harmful; R is non-pathogenic and harmless"
   ],
   "answer": "B",
   "why": "Pathogenic means disease-causing: S carries the capsule and kills the mouse, while R has none and does not.",
   "option_words": [
    10,
    10,
    10,
    10
   ]
  },
  {
   "n": 3,
   "course": "AP Biology",
   "unit": "Griffith experiment",
   "stem": "Which injection of Griffith's experiment killed the mouse how did it kill it?",
   "options": [
    "Heat-killed S plus living R, because the heat-killed S cells revived",
    "Living R alone, because the R cells gained a capsule in the mouse",
    "Heat-killed S plus living R, because the R cells were transformed",
    "Heat-killed S alone, because dead S cells still carry active toxin"
   ],
   "answer": "C",
   "why": "Transformation: the transforming factor from the dead S cells entered the living R cells and made them pathogenic.",
   "option_words": [
    11,
    13,
    11,
    11
   ]
  },
  {
   "n": 4,
   "course": "AP Biology",
   "unit": "Griffith purpose",
   "stem": "What did Griffith's experiment demonstrate about the genetic material?",
   "options": [
    "The transforming factor is DNA, moving between cells",
    "Bacteria reproduce only after cells are heat treated",
    "Mouse immune systems always kill a harmless bacterium",
    "A transforming factor moves from cell to cell"
   ],
   "answer": "D",
   "why": "Griffith showed transformation happens, but he did not identify the substance; Avery, McCarty and MacLeod later showed it was DNA.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 5,
   "course": "AP Biology",
   "unit": "Avery",
   "stem": "Which group identified the transforming substance as DNA?",
   "options": [
    "Avery, McCarty and MacLeod",
    "Watson and Crick's group",
    "Hershey and Chase's group",
    "Meselson and Stahl's group"
   ],
   "answer": "A",
   "why": "Avery, McCarty and MacLeod repeated the transformation work with purified fractions and found the activity was DNA.",
   "option_words": [
    4,
    4,
    4,
    4
   ]
  },
  {
   "n": 6,
   "course": "AP Biology",
   "unit": "Hershey-Chase labels",
   "stem": "Which radioactive isotope did Hershey and Chase use to label the phage protein?",
   "options": [
    "Phosphorus 32, attaching to the phosphate groups in DNA",
    "Sulfur 35, attaching to amino acids in the coat",
    "Nitrogen 15, attaching to the bases inside the DNA",
    "Carbon 14, attaching to the sugars in both molecules"
   ],
   "answer": "B",
   "why": "Sulfur is found in the amino acids of the phage coat but not in DNA, so 35S marked the protein.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 7,
   "course": "AP Biology",
   "unit": "Hershey-Chase result",
   "stem": "After agitation and centrifugation, where were the 35S and 32P found?",
   "options": [
    "35S in the pellet, 32P in the liquid above the cells",
    "Both in the pellet, showing the proteins entered cells",
    "35S in the liquid, 32P in the pellet with cells",
    "Both in the liquid, showing no material entered cells"
   ],
   "answer": "C",
   "why": "The protein coat stayed in the liquid while the labelled DNA entered the bacteria and ended up in the pellet.",
   "option_words": [
    11,
    9,
    10,
    9
   ]
  },
  {
   "n": 8,
   "course": "AP Biology",
   "unit": "Chargaff rules",
   "stem": "In a DNA sample 30% of the bases are adenine. What are the percentages of thymine, guanine and cytosine?",
   "options": [
    "T = 20%, G = 30%, C = 20%",
    "T = 30%, G = 30%, C = 10%",
    "T = 30%, G = 20%, C = 30%",
    "T = 30%, G = 20%, C = 20%"
   ],
   "answer": "D",
   "why": "Chargaff's rules: A = T and G = C, so the remaining 40% splits equally between G and C at 20% each.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 9,
   "course": "AP Biology",
   "unit": "Chargaff rules",
   "stem": "Which statement is one of Chargaff's rules for DNA composition?",
   "options": [
    "The percentage of adenine equals the percentage of thymine",
    "The percentage of adenine equals the percentage of guanine",
    "The percentage of thymine equals the percentage of cytosine",
    "The percentage of guanine equals the percentage of thymine"
   ],
   "answer": "A",
   "why": "In any species %A = %T and %G = %C, while the overall composition varies from one species to the next.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 10,
   "course": "AP Biology",
   "unit": "Purines",
   "stem": "Which pair of bases are the purines with double-ring structures?",
   "options": [
    "Thymine and cytosine",
    "Adenine and guanine",
    "Adenine and thymine",
    "Guanine and cytosine"
   ],
   "answer": "B",
   "why": "Purines are A and G, the larger double-ring bases; pyrimidines are T and C, the single-ring bases.",
   "option_words": [
    3,
    3,
    3,
    3
   ]
  },
  {
   "n": 11,
   "course": "AP Biology",
   "unit": "Pairing width",
   "stem": "Why must a purine pair with a pyrimidine across the double helix?",
   "options": [
    "That pairing gives the narrowest helix with the most hydrogen bonds",
    "That pairing keeps the bases on the outside of the sugar backbone",
    "That pairing gives the uniform helix width the X-ray data showed",
    "That pairing stops the strands from running in opposite directions"
   ],
   "answer": "C",
   "why": "Purine plus purine is too wide and pyrimidine plus pyrimidine too narrow, so one of each gives the correct diameter.",
   "option_words": [
    11,
    12,
    11,
    10
   ]
  },
  {
   "n": 12,
   "course": "AP Biology",
   "unit": "Hydrogen bonds",
   "stem": "How many hydrogen bonds form between a pair of adenine and thymine bases?",
   "options": [
    "Three hydrogen bonds, which weaker than the G and C pair",
    "Two hydrogen bonds, which stronger than the G and C pair",
    "Three hydrogen bonds, which stronger than the G and C pair",
    "Two hydrogen bonds, which weaker than the G and C pair"
   ],
   "answer": "D",
   "why": "A–T pairs have two hydrogen bonds while G–C pairs have three, which is why a GC pair holds together more strongly.",
   "option_words": [
    11,
    11,
    11,
    11
   ]
  },
  {
   "n": 13,
   "course": "AP Biology",
   "unit": "Watson-Crick model",
   "stem": "Which description matches the Watson and Crick model of DNA?",
   "options": [
    "Two antiparallel backbones outside with complementary bases paired inside",
    "Two parallel backbones outside with identical bases paired inside",
    "One long helix with the bases attached to the outside of it",
    "Two antiparallel backbones inside with the bases pointing outward"
   ],
   "answer": "A",
   "why": "The model has sugar-phosphate backbones on the outside running in opposite directions and bases paired in the interior.",
   "option_words": [
    9,
    9,
    12,
    9
   ]
  },
  {
   "n": 14,
   "course": "AP Biology",
   "unit": "Photo 51",
   "stem": "Which researcher produced the X-ray image known as Photo 51 of DNA?",
   "options": [
    "Maurice Wilkins, who used X-ray diffraction too",
    "Rosalind Franklin, who used X-ray diffraction",
    "James Watson, who built models from density data",
    "Francis Crick, who built models from density data"
   ],
   "answer": "B",
   "why": "Franklin's X-ray diffraction photograph showed the helical form and the 0.34 nm spacing of the bases.",
   "option_words": [
    7,
    6,
    8,
    8
   ]
  },
  {
   "n": 15,
   "course": "AP Biology",
   "unit": "Semiconservative",
   "stem": "What does the semiconservative model predict about each daughter molecule?",
   "options": [
    "Each daughter has two new strands and no old",
    "Each daughter has half of each strand mixed up",
    "Each daughter keeps one old and one new",
    "Each daughter has both old strands rejoined"
   ],
   "answer": "C",
   "why": "The original double helix unwinds and each old strand acts as a template for one new complementary strand.",
   "option_words": [
    9,
    9,
    8,
    7
   ]
  },
  {
   "n": 16,
   "course": "AP Biology",
   "unit": "Models named",
   "stem": "Which are the three competing models of DNA replication?",
   "options": [
    "Conservative, semiconservative and reciprocal",
    "Conservative, dispersive and translocational",
    "Semiconservative, dispersive and replicative",
    "Conservative, semiconservative and dispersive"
   ],
   "answer": "D",
   "why": "The three models are conservative where the original stays intact, semiconservative with one old strand each, and dispersive with mixed strands.",
   "option_words": [
    4,
    4,
    4,
    4
   ]
  },
  {
   "n": 17,
   "course": "AP Biology",
   "unit": "Meselson-Stahl method",
   "stem": "Which isotope pair did Meselson and Stahl use in their replication experiment?",
   "options": [
    "Heavy nitrogen 15 followed by light nitrogen 14",
    "Heavy sulfur 35 followed by light phosphorus 32",
    "Heavy carbon 14 followed by light nitrogen 15",
    "Heavy phosphorus 32 followed by light sulfur 35"
   ],
   "answer": "A",
   "why": "Bacteria were grown in 15N first, which made their DNA heavy, then transferred to 14N so new strands would be light.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 18,
   "course": "AP Biology",
   "unit": "Meselson-Stahl 1",
   "stem": "After the first replication round, Meselson and Stahl saw one band. What did that rule out?",
   "options": [
    "The semiconservative model, which would have given two separate bands",
    "The conservative model, which would have given two separate bands",
    "The dispersive model, which would have given two separate bands",
    "The dispersive model, which would have given a single light band"
   ],
   "answer": "B",
   "why": "A single intermediate-density band means every molecule has one old and one new strand, which rules out the conservative model.",
   "option_words": [
    10,
    10,
    10,
    11
   ]
  },
  {
   "n": 19,
   "course": "AP Biology",
   "unit": "Meselson-Stahl 2",
   "stem": "After the second replication round, they saw two bands. What did that rule out?",
   "options": [
    "The conservative model, predicting one band",
    "The semiconservative model, predicting one band",
    "The dispersive model, predicting one band",
    "The conservative model, predicting three bands"
   ],
   "answer": "C",
   "why": "The dispersive model predicts all molecules stay mixed at one density, so the light band after round two rules it out.",
   "option_words": [
    6,
    6,
    6,
    6
   ]
  },
  {
   "n": 20,
   "course": "AP Biology",
   "unit": "Replication template",
   "stem": "What is the basic principle that lets one DNA strand build its partner?",
   "options": [
    "The two strands are identical, so each can act as a template",
    "The two strands are unrelated, so each must be copied from scratch",
    "The two strands are single, so each must be doubled before copying",
    "The two strands are complementary, so each can act as a template"
   ],
   "answer": "D",
   "why": "Because A pairs with T and G pairs with C, the sequence of one strand specifies the sequence of its new partner.",
   "option_words": [
    12,
    12,
    12,
    12
   ]
  },
  {
   "n": 21,
   "course": "AP Biology",
   "unit": "Antiparallel",
   "stem": "What does the term antiparallel mean for the two DNA strands?",
   "options": [
    "The two strands run in opposite directions from 5' to 3'",
    "The two strands run in the same direction from 5' to 3'",
    "The two strands wind in opposite handed helices at once",
    "The two strands are joined in the middle by the phosphate groups"
   ],
   "answer": "A",
   "why": "Each backbone has a 5' end and a 3' end, and the two strands lie in opposite orientations along the helix.",
   "option_words": [
    11,
    12,
    10,
    12
   ]
  },
  {
   "n": 22,
   "course": "AP Biology",
   "unit": "Bonds in DNA",
   "stem": "What holds the two strands of DNA together and where is it located?",
   "options": [
    "Covalent bonds between paired bases on the inside",
    "Hydrogen bonds between paired bases on the inside",
    "Hydrogen bonds between the backbones on the outside",
    "Covalent bonds between the backbones on the outside"
   ],
   "answer": "B",
   "why": "The bases pair by hydrogen bonds in the interior, while covalent bonds hold each sugar-phosphate backbone together.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 23,
   "course": "AP Biology",
   "unit": "Nucleotide parts",
   "stem": "Which three components make up one DNA nucleotide?",
   "options": [
    "A nitrogenous base, an amino acid and a phosphate group",
    "A nitrogenous base, a sugar and a sulfur group",
    "A nitrogenous base, a sugar and a phosphate group",
    "A fatty acid, a sugar and a phosphate group"
   ],
   "answer": "C",
   "why": "Each nucleotide is a base attached to deoxyribose sugar and a phosphate group, and those units form the polymer.",
   "option_words": [
    10,
    9,
    9,
    9
   ]
  },
  {
   "n": 24,
   "course": "AP Biology",
   "unit": "Replication outcome",
   "stem": "Why does the Meselson and Stahl result support the semiconservative model?",
   "options": [
    "The intermediate band shows each new molecule keeps both old strands",
    "The two bands show each new molecule is made of only new strands",
    "The two bands show the old strands never separate at all",
    "The intermediate band shows each new molecule keeps one old strand"
   ],
   "answer": "D",
   "why": "One old plus one new strand gives the intermediate density, and a one to one split of the strands gives the light band in round two.",
   "option_words": [
    11,
    13,
    11,
    11
   ]
  },
  {
   "n": 25,
   "course": "AP Biology",
   "unit": "Griffith inference",
   "stem": "Heat-killed S cells did not kill the mouse in Griffith's experiment. What does that show?",
   "options": [
    "Dead S cells alone cannot cause the disease without living cells",
    "Dead S cells always lose their capsule, so the mouse survives",
    "Dead S cells were never pathogenic even when they were alive",
    "Dead S cells had their DNA destroyed by the heat treatment"
   ],
   "answer": "A",
   "why": "The heat-killed S cells were harmless on their own, but with living R cells they transferred the ability to be pathogenic.",
   "option_words": [
    11,
    11,
    11,
    11
   ]
  },
  {
   "n": 26,
   "course": "AP Biology",
   "unit": "Which isotope shows",
   "stem": "Why did Hershey and Chase use phosphorus 32 to label the DNA?",
   "options": [
    "DNA contains amino acids and protein contains almost none",
    "DNA contains phosphate groups and protein contains almost none",
    "DNA contains sulfur atoms and protein contains almost none",
    "DNA contains nitrogen bases and protein contains almost none"
   ],
   "answer": "B",
   "why": "Phosphorus is concentrated in the phosphate groups of DNA, so 32P labels DNA, while sulfur labels the protein coat.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 27,
   "course": "AP Biology",
   "unit": "Experimental logic",
   "stem": "In the transformation experiment, why did the final mixture produce living S cells?",
   "options": [
    "The heat resurrected the dead S cells inside the mouse body",
    "The living R cells fused with the dead S cells to become S",
    "The living R cells took up DNA and began making the capsule",
    "The mouse's immune system built a capsule around the R cells"
   ],
   "answer": "C",
   "why": "Transformation changes genotype and phenotype because the living cells assimilate foreign DNA, so they now make S-type capsules.",
   "option_words": [
    11,
    13,
    12,
    11
   ]
  },
  {
   "n": 28,
   "course": "AP Biology",
   "unit": "Replication start",
   "stem": "What happens to the parental DNA molecule at the start of replication?",
   "options": [
    "It splits into separate nucleotides first",
    "It stays intact while a new helix is built",
    "It condenses into a denser structure first",
    "It unwinds so its strands act as templates"
   ],
   "answer": "D",
   "why": "The parent unwinds so each complementary strand can be read as a template for a new strand; that is why the model is semiconservative.",
   "option_words": [
    6,
    9,
    7,
    8
   ]
  },
  {
   "n": 29,
   "course": "AP Biology",
   "unit": "Base pairing rule",
   "stem": "Which base pairing is correct for the Watson and Crick model?",
   "options": [
    "Adenine pairs with thymine and guanine pairs with cytosine",
    "Adenine pairs with guanine and thymine pairs with cytosine",
    "Adenine pairs with cytosine and guanine pairs with thymine",
    "Adenine pairs with adenine and thymine pairs with thymine"
   ],
   "answer": "A",
   "why": "The model has A–T and G–C pairing, which keeps a purine paired with a pyrimidine and gives a constant helix width.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 30,
   "course": "AP Biology",
   "unit": "Two bonds or three",
   "stem": "A DNA region is rich in G and C pairs. How does that affect its stability?",
   "options": [
    "Less stable, because GC pairs have two hydrogen bonds only",
    "More stable, because GC pairs have three hydrogen bonds",
    "More stable, because GU pairs have two hydrogen bonds only",
    "Less stable, because GC pairs have three hydrogen bonds"
   ],
   "answer": "B",
   "why": "G–C pairs have three hydrogen bonds compared with two in A–T, so GC-rich DNA is harder to separate.",
   "option_words": [
    10,
    9,
    10,
    9
   ]
  },
  {
   "n": 31,
   "course": "AP Biology",
   "unit": "Which model",
   "stem": "A scientist proposes each new DNA molecule keeps both original strands. Which model is that?",
   "options": [
    "The semiconservative model, ruled out in round one",
    "The dispersive model, ruled out in round one",
    "The conservative model, ruled out in round one",
    "The replicative model, ruled out in round two"
   ],
   "answer": "C",
   "why": "The conservative model predicts the original molecule stays intact and a separate new helix is made, which the single intermediate band rules out.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 32,
   "course": "AP Biology",
   "unit": "Franklin evidence",
   "stem": "The X-ray images produced by Franklin let Watson deduce which of the following?",
   "options": [
    "The exact sequence of bases in the chromosome",
    "The three dimensional shape of the sugar molecule",
    "The number of genes that each chromosome carries",
    "The width of the helix and base spacing"
   ],
   "answer": "D",
   "why": "The diffraction images showed the helical pattern, the 0.34 nm spacing and the 2 nm width of the molecule.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 33,
   "course": "AP Biology",
   "unit": "Purpose wording",
   "stem": "What was the purpose of Meselson and Stahl's experiment?",
   "options": [
    "To test whether DNA replication is semiconservative",
    "To test whether DNA replication is conservative",
    "To show that DNA is composed of two strands only",
    "To measure the density of the bacterial chromosome"
   ],
   "answer": "A",
   "why": "The experiment tested the three models and the data supported the semiconservative model.",
   "option_words": [
    7,
    7,
    10,
    8
   ]
  }
 ]
};
