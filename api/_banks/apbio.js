// Offline fallback for the AP Bio deck (Unit 5, her study guide). The live set is fetched from
// https://royceai.com/tutor/drill/apbio.json; this copy only serves if that fetch fails.
module.exports = {
 "id": "apbio",
 "title": "AP Biology — Unit 5 Heredity",
 "generated": "2026-12-09",
 "source": "Teacher slide decks Ch 13 (slides 1-51), Ch 14 (1-75), Ch 15 (1-49) plus Carter's Punnett practice page and 'Genetics Practice 4: Pedigrees' worksheet. Unit 5 test: Friday 2026-12-11.",
 "courses": [
  "AP Biology"
 ],
 "sets": [
  {
   "set": 1,
   "generated": "2026-12-09",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Anaphase I",
     "stem": "Homologous chromosomes separate during which meiotic stage, and what stays attached?",
     "options": [
      "Anaphase I, with sister chromatids still joined at centromeres",
      "Anaphase II, with homologous pairs still joined at centromeres",
      "Metaphase I, with sister chromatids still joined at centromeres",
      "Telophase I, with homologous pairs still joined at centromeres"
     ],
     "answer": "A",
     "why": "Anaphase I is the reductional step: homologs move to opposite poles while each chromosome is still two chromatids joined at its centromere.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Anaphase II",
     "stem": "What separates during anaphase II of meiosis?",
     "options": [
      "Homologous chromosomes of each pair move to opposite poles",
      "Sister chromatids of each chromosome move to opposite poles",
      "Tetrads of paired homologous chromosomes move to opposite poles",
      "Centromeres of each chromosome duplicate before moving to poles"
     ],
     "answer": "B",
     "why": "Meiosis II is equational: the centromeres finally release, so sister chromatids separate exactly as they do in mitosis.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Crossing over",
     "stem": "During which stage does crossing over occur, and between which structures?",
     "options": [
      "Prophase II, between non-sister chromatids of homologous chromosomes",
      "Metaphase I, between sister chromatids of the same chromosome",
      "Prophase I, between non-sister chromatids of homologous chromosomes",
      "Anaphase I, between sister chromatids of the same chromosome"
     ],
     "answer": "C",
     "why": "Crossing over happens at chiasmata in prophase I, exchanging corresponding segments between non-sister chromatids of a homolog pair.",
     "option_words": [
      8,
      9,
      8,
      9
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Chiasma",
     "stem": "A chiasma visible in prophase I is best described as which of the following?",
     "options": [
      "A point where sister chromatids have separated completely",
      "A region where the nuclear envelope is reforming",
      "A site where the spindle fiber attaches to the centromere",
      "A point where non-sister chromatids have exchanged segments"
     ],
     "answer": "D",
     "why": "A chiasma is the physical crossover point, which is why the number of chiasmata sets the number of crossovers on a chromosome.",
     "option_words": [
      8,
      8,
      10,
      8
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "Tetrad",
     "stem": "A tetrad in prophase I consists of which of the following?",
     "options": [
      "Two homologous chromosomes, each with two sister chromatids",
      "Two sister chromatids from a single replicated chromosome",
      "Four separate chromosomes from four different homolog pairs",
      "Four chromatids from two nonhomologous chromosomes"
     ],
     "answer": "A",
     "why": "Synapsis pairs the homologs, and because each is already replicated the pair carries four chromatids in total.",
     "option_words": [
      8,
      8,
      8,
      6
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "Independent assortment",
     "stem": "A human makes about how many gamete combinations from independent assortment alone?",
     "options": [
      "About 46 million, from 2 to the 23rd power",
      "About 8.4 million, from 2 to the 23rd power",
      "About 8.4 thousand, from 23 squared combinations",
      "About 4.6 million, from 23 squared combinations"
     ],
     "answer": "B",
     "why": "Each of the 23 pairs orients randomly at metaphase I, giving 2^23, roughly 8.4 million combinations before crossing over is counted.",
     "option_words": [
      9,
      9,
      7,
      7
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Independent assortment",
     "stem": "Independent assortment of chromosomes is produced by which event?",
     "options": [
      "Separation of sister chromatids at the metaphase II plate",
      "Exchange of chromosome segments between non-sister chromatids",
      "Random orientation of tetrads at the metaphase I plate",
      "Replication of DNA before the first meiotic division"
     ],
     "answer": "C",
     "why": "Which homolog faces which pole is random at metaphase I, so maternal and paternal chromosomes mix independently in the gametes.",
     "option_words": [
      9,
      7,
      9,
      8
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Variation",
     "stem": "Which list gives the three sources of genetic variation in sexual reproduction?",
     "options": [
      "Crossing over, DNA replication, and random fertilization",
      "Independent assortment, mutation, and random fertilization",
      "Crossing over, independent assortment, and DNA replication",
      "Crossing over, independent assortment, and random fertilization"
     ],
     "answer": "D",
     "why": "Mutation creates new alleles over long time, but the variation a cross produces comes from crossing over, independent assortment and which gametes fuse.",
     "option_words": [
      7,
      6,
      7,
      7
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Oogenesis",
     "stem": "One primary oocyte completes meiosis. What is produced?",
     "options": [
      "One haploid ovum and three polar bodies of unequal size",
      "Four haploid ova of equal size and equal cytoplasm",
      "Two haploid ova and two polar bodies of equal size",
      "One diploid ovum and three haploid polar bodies"
     ],
     "answer": "A",
     "why": "Cytokinesis is unequal in oogenesis so one cell keeps nearly all the cytoplasm; the other three products become polar bodies.",
     "option_words": [
      10,
      9,
      10,
      8
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "Spermatogenesis",
     "stem": "A primary spermatocyte finishes meiosis. What is the outcome?",
     "options": [
      "One haploid sperm and three polar bodies of unequal size",
      "Four haploid sperm of equal size and equal cytoplasm",
      "Two haploid sperm and two diploid secondary cells",
      "Four diploid sperm of equal size and equal cytoplasm"
     ],
     "answer": "B",
     "why": "Spermatogenesis divides cytoplasm evenly, so a single primary spermatocyte yields four functional sperm rather than one egg.",
     "option_words": [
      10,
      9,
      8,
      9
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Karyotype",
     "stem": "A karyotype is best defined as which of the following?",
     "options": [
      "A display of all alleles present at one gene locus",
      "A record of the phenotypes shown by one family",
      "A display of all chromosomes paired by size and shape",
      "A count of the chromatids present in one cell"
     ],
     "answer": "C",
     "why": "Karyotyping arranges condensed chromosomes in homologous pairs, which is how an extra or missing chromosome becomes visible.",
     "option_words": [
      10,
      9,
      10,
      9
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Homologs",
     "stem": "Homologous chromosomes are best described as which of the following?",
     "options": [
      "Two identical copies joined at a single shared centromere",
      "Two chromosomes carrying completely different sets of genes",
      "Two chromatids produced by replication of one chromosome",
      "A maternal and paternal chromosome pair with identical loci"
     ],
     "answer": "D",
     "why": "Homologs carry the same genes at the same loci but may carry different alleles; identical copies joined at one centromere are sister chromatids.",
     "option_words": [
      9,
      8,
      8,
      9
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Ploidy",
     "stem": "After fertilization, the zygote of a human contains which chromosome number?",
     "options": [
      "46 chromosomes, restoring the diploid number of the species",
      "23 chromosomes, restoring the haploid number of the species",
      "92 chromosomes, doubling the diploid number of the species",
      "46 chromosomes, doubling the haploid number of the species"
     ],
     "answer": "A",
     "why": "Two haploid gametes fuse, so 23 plus 23 gives 46 and the diploid state is restored.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Ploidy",
     "stem": "A human gamete normally contains which of the following?",
     "options": [
      "46 chromosomes, one from each homologous pair",
      "23 chromosomes, one from each homologous pair",
      "23 chromosomes, two from each homologous pair",
      "46 chromosomes, two from each homologous pair"
     ],
     "answer": "B",
     "why": "Meiosis reduces the chromosome number by half, so each gamete carries exactly one member of every homologous pair.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Meiosis vs mitosis",
     "stem": "Which statement correctly distinguishes meiosis from mitosis?",
     "options": [
      "Meiosis has one division and halves the chromosome number",
      "Meiosis has two divisions and doubles the chromosome number",
      "Meiosis has two divisions and halves the chromosome number",
      "Meiosis has one division and keeps the chromosome number"
     ],
     "answer": "C",
     "why": "Mitosis is one division that preserves ploidy; meiosis is two divisions that reduce a diploid cell to haploid products.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "DNA replication",
     "stem": "When does DNA replication occur relative to the two meiotic divisions?",
     "options": [
      "Before meiosis I and again before meiosis II",
      "Before meiosis II only, with no replication before meiosis I",
      "After both divisions, during formation of the gametes",
      "Before meiosis I only, with no replication before meiosis II"
     ],
     "answer": "D",
     "why": "The single S phase precedes meiosis I; meiosis II separates the chromatids that already exist, so no second replication occurs.",
     "option_words": [
      8,
      10,
      8,
      10
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Synapsis",
     "stem": "Synapsis during prophase I refers to which of the following?",
     "options": [
      "The pairing of homologous chromosomes into tetrads",
      "The separation of homologous chromosomes at the poles",
      "The alignment of chromosomes on the metaphase plate",
      "The condensation of chromatin into visible chromosomes"
     ],
     "answer": "A",
     "why": "Synapsis is the physical pairing of homologs, and it is the precondition for crossing over between their non-sister chromatids.",
     "option_words": [
      7,
      8,
      8,
      7
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "Meiosis I products",
     "stem": "At the end of meiosis I, each daughter cell contains which of the following?",
     "options": [
      "The diploid number of chromosomes, each with two chromatids",
      "The haploid number of chromosomes, each with two chromatids",
      "The haploid number of chromosomes, each with one chromatid",
      "The diploid number of chromosomes, each with one chromatid"
     ],
     "answer": "B",
     "why": "Homologs have separated so the count is haploid, but centromeres have not divided, so each chromosome is still two chromatids.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Meiosis II products",
     "stem": "After meiosis II is complete, each daughter cell holds which of the following?",
     "options": [
      "The haploid number of chromosomes, each with two chromatids",
      "The diploid number of chromosomes, each with one chromatid",
      "The haploid number of chromosomes, each with one chromatid",
      "The diploid number of chromosomes, each with two chromatids"
     ],
     "answer": "C",
     "why": "Anaphase II releases the centromeres, so the four products are haploid cells whose chromosomes are single chromatids.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Why meiosis",
     "stem": "Why is meiosis necessary for sexual reproduction to produce viable offspring?",
     "options": [
      "It doubles the chromosome number so fertilization restores diploidy",
      "It removes all mutations before the gametes fuse at fertilization",
      "It copies chromosomes so each gamete carries a full diploid set",
      "It halves the chromosome number so fertilization restores diploidy"
     ],
     "answer": "D",
     "why": "Without halving, each generation of fertilization would double the chromosome number instead of holding it constant.",
     "option_words": [
      9,
      10,
      11,
      9
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Fertilization",
     "stem": "What does fertilization accomplish at the chromosome level?",
     "options": [
      "It combines two haploid sets and restores the diploid number",
      "It combines two diploid sets and doubles the chromosome number",
      "It halves the chromosome number and produces haploid offspring",
      "It duplicates each chromosome so the zygote has four sets"
     ],
     "answer": "A",
     "why": "Fertilization is the complement of meiosis: two n gametes make a 2n zygote with one homolog of each pair from each parent.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Crossing over",
     "stem": "Crossing over changes which of the following in the resulting gametes?",
     "options": [
      "The total number of chromosomes carried in a gamete",
      "The combinations of alleles on a single chromosome",
      "The ploidy of the cell that will be produced",
      "The number of chromatids present at anaphase I"
     ],
     "answer": "B",
     "why": "Crossing over swaps corresponding segments, so the allele combinations on a chromosome change while the chromosome count does not.",
     "option_words": [
      9,
      8,
      9,
      8
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Chromatid count",
     "stem": "At metaphase I, how many chromatids does one human cell contain?",
     "options": [
      "46 chromatids, because each of the 46 chromosomes is replicated",
      "23 chromatids, because each of the 23 pairs is replicated",
      "92 chromatids, because each of the 46 chromosomes is replicated",
      "46 chromatids, because each of the 23 pairs is replicated"
     ],
     "answer": "C",
     "why": "The cell has 46 replicated chromosomes, and replication gives each two chromatids, so the count is 92 rather than 46.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Independent assortment",
     "stem": "An organism has 2n = 6. How many gamete combinations come from independent assortment?",
     "options": [
      "Six combinations, from the diploid chromosome number",
      "Three combinations, from the haploid chromosome number",
      "Sixty-four combinations, from 2 raised to the sixth power",
      "Eight combinations, from 2 raised to the third power"
     ],
     "answer": "D",
     "why": "The exponent is the number of homolog pairs, which is 3 here, so 2^3 gives eight combinations rather than 2^6.",
     "option_words": [
      7,
      7,
      9,
      9
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "DNA versus chromosomes",
     "stem": "How does a cell at the start of meiosis II compare with the parent cell?",
     "options": [
      "Half the DNA and half the chromosome number",
      "The same DNA and half the chromosome number",
      "Half the DNA and the same chromosome number",
      "The same DNA and the same chromosome number"
     ],
     "answer": "A",
     "why": "Meiosis I halves both the DNA content and the chromosome number, so a prophase II cell has n chromosomes with two chromatids.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Oogenesis",
     "stem": "Why does oogenesis divide the cytoplasm so unequally?",
     "options": [
      "So four cells can each carry the nutrients an embryo needs",
      "So one cell carries the nutrients a developing embryo needs",
      "So the polar bodies can each carry a full haploid nucleus",
      "So the egg can carry twice the diploid chromosome number"
     ],
     "answer": "B",
     "why": "Polar bodies are byproducts that discard extra chromosome sets; the uneven split concentrates cytoplasm and nutrients in the egg.",
     "option_words": [
      11,
      10,
      11,
      10
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Prophase I",
     "stem": "Which event occurs during prophase I but not during mitotic prophase?",
     "options": [
      "Chromosomes condense and become visible under the microscope",
      "The nuclear envelope breaks down and the spindle begins forming",
      "Homologs pair as tetrads and exchange segments at chiasmata",
      "Centrioles move apart toward opposite ends of the cell"
     ],
     "answer": "C",
     "why": "Condensation, envelope breakdown and spindle formation happen in both; pairing of homologs and crossing over are meiosis-specific.",
     "option_words": [
      8,
      10,
      9,
      9
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "2n arithmetic",
     "stem": "A parent cell has 2n = 24. Give the cells, chromosomes and chromatids at the end of meiosis I.",
     "options": [
      "Two cells, each with twelve chromosomes and twelve chromatids",
      "Four cells, each with twelve chromosomes and twenty-four chromatids",
      "Two cells, each with twenty-four chromosomes and forty-eight chromatids",
      "Two cells, each with twelve chromosomes and twenty-four chromatids"
     ],
     "answer": "D",
     "why": "Homologs separate at meiosis I but centromeres do not divide, so each of the two cells keeps 12 two-chromatid chromosomes.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Crossing over",
     "stem": "If crossing over were completely prevented, which outcome would follow?",
     "options": [
      "Gametes would carry fewer new combinations than normal",
      "Chromosome number would double in the resulting gametes",
      "Homologs would fail to separate during anaphase I",
      "Sister chromatids would separate during anaphase I instead"
     ],
     "answer": "A",
     "why": "Crossing over recombines alleles within a chromosome, so blocking it reduces the variety of gametes without affecting segregation.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Diagram identification",
     "stem": "A diagram shows whole two-chromatid chromosomes separating in pairs. Which division is it?",
     "options": [
      "Anaphase II of meiosis, where homologous chromosomes separate",
      "Anaphase I of meiosis, where homologous chromosomes separate",
      "Anaphase of mitosis, where homologous chromosomes separate",
      "Anaphase I of meiosis, where sister chromatids separate"
     ],
     "answer": "B",
     "why": "Two-chromatid chromosomes moving apart in homolog pairs is anaphase I; single chromatids moving apart would be anaphase II.",
     "option_words": [
      8,
      8,
      7,
      8
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Allele",
     "stem": "In meiosis, an allele is best described as which of the following?",
     "options": [
      "One locus carrying two different genes at once",
      "One chromosome carrying many different genes at once",
      "One gene version found at a particular locus",
      "One chromatid carrying a complete haploid chromosome set"
     ],
     "answer": "C",
     "why": "Alleles are alternative versions of the same gene, and homologs may carry different alleles at the same locus.",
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
     "unit": "Segregation",
     "stem": "Why does each gamete receive only one allele for each gene?",
     "options": [
      "Sister chromatids separate in anaphase I so each gets one",
      "Homologs replicate in anaphase I so each gamete gets one",
      "Chromosomes fuse in anaphase I so each gamete gets one",
      "Homologs separate in anaphase I so each gamete gets one"
     ],
     "answer": "D",
     "why": "The law of segregation is the genetic statement of anaphase I: the two homologs, carrying the two alleles, go to different poles.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Variation outcome",
     "stem": "Four products of one meiosis are usually genetically different. Why?",
     "options": [
      "Crossing over and independent assortment mix the alleles",
      "Sister chromatids separate twice to reshuffle the alleles",
      "DNA replication introduces a new mutation in every allele",
      "Homologs replicate again after the first meiotic division"
     ],
     "answer": "A",
     "why": "Crossing over in prophase I and random tetrad orientation in metaphase I both mix maternal and paternal alleles into new combinations.",
     "option_words": [
      8,
      8,
      9,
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
  },
  {
   "set": 2,
   "generated": "2026-12-09",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Character vs trait",
     "stem": "In Mendel's vocabulary, flower color is the character. What is 'purple'?",
     "options": [
      "A trait, which is one variant of that heritable character",
      "A character, which is one variant of that heritable trait",
      "A locus, which is one position on a homologous chromosome",
      "An allele, which is one chromosome carrying that character"
     ],
     "answer": "A",
     "why": "A character is the feature that varies; each variant of it, such as purple or white, is a trait.",
     "option_words": [
      10,
      10,
      10,
      9
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Blending hypothesis",
     "stem": "What observation most directly refutes the blending hypothesis of inheritance?",
     "options": [
      "A dominant trait appears in the F1 generation",
      "A recessive trait reappears in the F2 generation",
      "The F1 generation resembles one parent exactly",
      "The F2 generation shows three phenotypes at once"
     ],
     "answer": "B",
     "why": "Blending predicts that a hidden factor is permanently diluted, so the reappearance of white flowers in F2 is the decisive contradiction.",
     "option_words": [
      8,
      8,
      7,
      8
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Particulate hypothesis",
     "stem": "Mendel's particulate hypothesis states which of the following?",
     "options": [
      "Parents pass fluids that blend the offspring's traits together",
      "Parents pass whole chromosomes that fuse into a new set",
      "Parents pass discrete heritable units that keep their identity",
      "Parents pass phenotypes that are copied exactly by offspring"
     ],
     "answer": "C",
     "why": "Genes are particles that are not blended or diluted, which is why an allele hidden in F1 can still be expressed in F2.",
     "option_words": [
      9,
      10,
      9,
      9
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Why peas",
     "stem": "Which feature of garden peas made them useful for Mendel's experiments?",
     "options": [
      "Long generation time with few offspring and controlled mating",
      "Short generation time with many offspring and random mating",
      "Long generation time with few offspring and random mating",
      "Short generation time with many offspring and controlled mating"
     ],
     "answer": "D",
     "why": "Peas gave him large families quickly, and he could self- or cross-pollinate by hand, which is what a quantitative study needs.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "True-breeding",
     "stem": "A true-breeding variety is one that does which of the following?",
     "options": [
      "Produces offspring identical to itself when self-pollinated",
      "Produces offspring of mixed phenotypes when self-pollinated",
      "Produces only heterozygous offspring when cross-pollinated",
      "Produces no offspring at all when self-pollinated"
     ],
     "answer": "A",
     "why": "True-breeding means homozygous: self-pollination keeps producing the same variety rather than splitting into two phenotypes.",
     "option_words": [
      7,
      7,
      6,
      7
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "F1 phenotype",
     "stem": "Two true-breeding varieties, purple and white, are crossed. Why is F1 all purple?",
     "options": [
      "Each F1 plant carries two purple alleles and no white allele",
      "Each F1 plant carries one purple allele and one white allele",
      "Each F1 plant carries two white alleles and no purple allele",
      "Each F1 plant carries one purple allele and two white alleles"
     ],
     "answer": "B",
     "why": "F1 is heterozygous, and because purple is dominant the white allele has no noticeable effect on the phenotype.",
     "option_words": [
      11,
      11,
      11,
      11
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Mendel's ratio",
     "stem": "Mendel counted 705 purple and 224 white F2 plants. What did that ratio establish?",
     "options": [
      "Purple is recessive, and the white allele was lost in the F1",
      "White is dominant, and the purple allele arose by new mutation",
      "Purple is dominant, and the white allele was hidden but intact",
      "Both alleles are codominant, and each shows in the F2"
     ],
     "answer": "C",
     "why": "The near 3:1 ratio fits a model where one allele masks the other without destroying it, since white returns unchanged.",
     "option_words": [
      12,
      11,
      11,
      10
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Segregation",
     "stem": "Which statement is the law of segregation?",
     "options": [
      "The two alleles for a character stay together in every gamete",
      "The two characters for an allele assort independently of each other",
      "The two chromosomes for a gene replicate before every division",
      "The two alleles for a character separate into different gametes"
     ],
     "answer": "D",
     "why": "Each gamete gets one allele because the homologs carrying them are separated during meiosis I.",
     "option_words": [
      11,
      11,
      10,
      10
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Segregation basis",
     "stem": "What cellular event is the physical basis of the law of segregation?",
     "options": [
      "Homologous chromosomes separate during anaphase I of meiosis",
      "Sister chromatids separate during anaphase II of meiosis",
      "Homologous chromosomes pair during prophase I of meiosis",
      "Chromosomes replicate during the S phase before meiosis"
     ],
     "answer": "A",
     "why": "The law of segregation describes what meiosis does: the two homologs, and therefore the two alleles, go to different poles.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "HhTt gametes",
     "stem": "An HhTt individual makes gametes. Which list is complete and correct?",
     "options": [
      "HT and ht only, keeping the parental combinations",
      "HT, Ht, hT and ht, one allele from each pair",
      "HH, Tt, hh and tt, pairing like alleles together",
      "HhTt and hhtt, keeping both genes together always"
     ],
     "answer": "B",
     "why": "Each gamete takes one allele of each gene, so all four combinations appear, and equally often when genes are unlinked.",
     "option_words": [
      8,
      10,
      9,
      8
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Phenotype vs genotype",
     "stem": "PP and Pp plants are both purple. What does this show?",
     "options": [
      "They share a genotype but differ in phenotype",
      "They differ in both phenotype and genotype",
      "They share a phenotype but differ in genotype",
      "They share both phenotype and genotype"
     ],
     "answer": "C",
     "why": "Phenotype is the appearance and genotype is the allele pair, so dominant homozygotes and heterozygotes can look identical.",
     "option_words": [
      8,
      7,
      8,
      6
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Monohybrid ratio",
     "stem": "What is the phenotypic ratio of the F2 from a monohybrid cross of two heterozygotes?",
     "options": [
      "One dominant to three recessive",
      "One dominant to two intermediate",
      "Nine dominant to three recessive",
      "Three dominant to one recessive"
     ],
     "answer": "D",
     "why": "Aa x Aa gives 3/4 dominant-looking and 1/4 recessive, because only the aa class shows the recessive trait.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Genotypic ratio",
     "stem": "Which F2 ratio from a monohybrid cross describes genotypes rather than appearances?",
     "options": [
      "One homozygous dominant to two heterozygous to one recessive",
      "Three homozygous dominant to one homozygous recessive",
      "One homozygous dominant to one heterozygous to one recessive",
      "Two homozygous dominant to one heterozygous to one recessive"
     ],
     "answer": "A",
     "why": "The 2x2 square yields one AA, two Aa and one aa, which is a 1:2:1 genotypic ratio behind the 3:1 phenotype.",
     "option_words": [
      9,
      7,
      9,
      9
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Testcross",
     "stem": "In a testcross, the individual with the dominant phenotype is crossed with which partner?",
     "options": [
      "A homozygous dominant individual for that character",
      "A homozygous recessive individual for that character",
      "A heterozygous individual for that character",
      "An individual of unknown genotype for that character"
     ],
     "answer": "B",
     "why": "Crossing to the homozygous recessive is the only design that lets a recessive offspring reveal a hidden allele.",
     "option_words": [
      7,
      7,
      6,
      8
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Testcross result",
     "stem": "A testcross produces some offspring with the recessive phenotype. What follows?",
     "options": [
      "The unknown parent was homozygous dominant for that character",
      "The unknown parent was homozygous recessive for that character",
      "The unknown parent was heterozygous for that character",
      "The character is controlled by more than one gene"
     ],
     "answer": "C",
     "why": "A recessive offspring must have inherited one recessive allele from each parent, so the unknown parent carried one.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Testcross limit",
     "stem": "What can a testcross NOT establish from a small number of offspring?",
     "options": [
      "That the unknown parent is heterozygous",
      "That the character is controlled by one gene",
      "That the recessive phenotype is possible",
      "That the unknown parent is homozygous dominant"
     ],
     "answer": "D",
     "why": "No recessive offspring is weak evidence: a heterozygote can easily produce all dominant children by chance, so homozygosity needs a large family.",
     "option_words": [
      6,
      8,
      6,
      7
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Punnett square",
     "stem": "In a Punnett square, what is written along the outside edges?",
     "options": [
      "The gametes each parent can produce",
      "The genotypes of the offspring produced",
      "The phenotypes of the parental generation",
      "The alleles present in the zygote after fusion"
     ],
     "answer": "A",
     "why": "The edges hold gametes because each box is one sperm meeting one egg, and the box is filled by combining them.",
     "option_words": [
      6,
      6,
      6,
      8
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "Dihybrid ratio",
     "stem": "What phenotypic ratio appears in the F2 of a dihybrid cross of two heterozygotes?",
     "options": [
      "Three to one in each of two separate characters",
      "Nine to three to three to one out of sixteen",
      "One to two to one in each of two characters",
      "Nine to seven when both genes are on one chromosome"
     ],
     "answer": "B",
     "why": "The 4x4 square gives 9 both dominant, 3 and 3 for one dominant, and 1 both recessive.",
     "option_words": [
      9,
      10,
      10,
      10
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Independent assortment",
     "stem": "Under which condition does the law of independent assortment hold for two genes?",
     "options": [
      "The genes sit close together on the same chromosome",
      "The genes are both on the same chromosome at any distance",
      "The genes sit on different chromosomes or very far apart",
      "The genes are alleles of a single locus on one chromosome"
     ],
     "answer": "C",
     "why": "Close linkage on one chromosome makes alleles travel together, which is precisely when independent assortment fails.",
     "option_words": [
      9,
      11,
      10,
      11
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Multiplication rule",
     "stem": "The multiplication rule is used when you want the probability that which occurs?",
     "options": [
      "Either one of two mutually exclusive events happens",
      "Two dependent events happen in a fixed order",
      "Neither of two independent events happens at all",
      "Two independent events both happen together"
     ],
     "answer": "D",
     "why": "Independent events multiply: the chance of both is the product, as in 1/4 for yy times 1/4 for rr.",
     "option_words": [
      8,
      8,
      8,
      6
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Addition rule",
     "stem": "Which rule applies when either of two mutually exclusive outcomes satisfies the question?",
     "options": [
      "Either one of two mutually exclusive events happens",
      "Two independent events both happen together",
      "Two dependent events happen in a fixed order",
      "Neither of two mutually exclusive events happens"
     ],
     "answer": "A",
     "why": "Mutually exclusive outcomes add, which is how two different genotypes that both satisfy the question are combined.",
     "option_words": [
      8,
      6,
      8,
      7
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Monohybrid math",
     "stem": "Two heterozygotes are crossed. What fraction of their offspring show the recessive phenotype?",
     "options": [
      "One half, because only the aa class shows it",
      "One quarter, because only the aa class shows it",
      "Three quarters, because only the aa class shows it",
      "None, because the dominant allele masks it entirely"
     ],
     "answer": "B",
     "why": "The square gives 1/4 AA, 1/2 Aa and 1/4 aa, and only the aa quarter has no dominant allele to mask the recessive one.",
     "option_words": [
      9,
      9,
      9,
      8
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Monohybrid math",
     "stem": "A heterozygote is crossed with a homozygous recessive. What fraction show the recessive trait?",
     "options": [
      "One quarter, because half the offspring are aa",
      "Three quarters, because half the offspring are aa",
      "One half, because half the offspring are aa",
      "None, because the heterozygous parent masks the trait"
     ],
     "answer": "C",
     "why": "Aa x aa gives 1/2 Aa and 1/2 aa, so half the offspring have no dominant allele at that locus.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Dihybrid math",
     "stem": "In a cross of YyRr x YyRr, what fraction of offspring are green and wrinkled?",
     "options": [
      "One eighth, from one quarter times one quarter",
      "Three sixteenths, from one quarter times one quarter",
      "One quarter, from one quarter times one quarter",
      "One sixteenth, from one quarter times one quarter"
     ],
     "answer": "D",
     "why": "The traits are independent, so P(yy) = 1/4 and P(rr) = 1/4 multiply to give 1/16 for the double recessive class.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Two-gene math",
     "stem": "Both genes are unlinked. In AaBb x Aabb, what fraction of the offspring are aabb?",
     "options": [
      "One eighth, from one quarter times one half",
      "One quarter, from one quarter times one half",
      "One sixteenth, from one quarter times one half",
      "One half, from one quarter times one half"
     ],
     "answer": "A",
     "why": "Aa x Aa gives aa with probability 1/4, Bb x bb gives bb with probability 1/2, and the product is 1/8.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Two-gene math",
     "stem": "In the cross AaBb x Aabb, what is the probability of the Aabb genotype?",
     "options": [
      "One eighth, from one half times one half",
      "One quarter, from one half times one half",
      "Three eighths, from one half times one half",
      "One half, from one half times one half"
     ],
     "answer": "B",
     "why": "Aa x Aa gives Aa with probability 1/2 and Bb x bb gives bb with probability 1/2, so the product is 1/4.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Two-gene math",
     "stem": "In AaBbCc x aaBbCc, what is the chance of aaBBcc or Aabbcc?",
     "options": [
      "One eighth, from adding one thirty-second twice",
      "One thirty-second, from adding one thirty-second twice",
      "One sixteenth, from adding one thirty-second twice",
      "One fourth, from adding one thirty-second twice"
     ],
     "answer": "C",
     "why": "Each combination is 1/2 x 1/4 x 1/4 = 1/32, and because either satisfies the question the two are added to 1/16.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Addition practice",
     "stem": "Two carrier parents (Aa x Aa) plan two children. What is the chance both are affected?",
     "options": [
      "One eighth, from one quarter times one quarter",
      "One quarter, from one quarter times one quarter",
      "Three sixteenths, from one quarter times one quarter",
      "One sixteenth, from one quarter times one quarter"
     ],
     "answer": "D",
     "why": "Each child's chance of aa is 1/4 and the two conceptions are independent, so the joint probability is 1/16.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Complement rule",
     "stem": "Two carrier parents plan two children. What is the chance at least one is affected?",
     "options": [
      "Seven sixteenths, which is one minus nine sixteenths",
      "Nine sixteenths, which is one minus seven sixteenths",
      "One quarter, which is the chance for a single child",
      "One half, which is the chance for either child alone"
     ],
     "answer": "A",
     "why": "P(none affected) = (3/4)^2 = 9/16, so at least one is the complement, 1 - 9/16 = 7/16.",
     "option_words": [
      8,
      8,
      10,
      10
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Dihybrid square",
     "stem": "How many squares does a Punnett square for two unlinked genes contain?",
     "options": [
      "Four squares, two gametes by two gametes",
      "Sixteen squares, four gametes by four gametes",
      "Eight squares, four gametes by two gametes",
      "Thirty-two squares, four gametes by eight gametes"
     ],
     "answer": "B",
     "why": "Each parent produces four gamete types, so the dihybrid square is 4 by 4 and holds sixteen offspring combinations.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Ratio to parents",
     "stem": "Offspring from one cross show a 3 to 1 dominant to recessive ratio. What were the parents?",
     "options": [
      "One parent heterozygous and one homozygous recessive",
      "One parent homozygous dominant and one homozygous recessive",
      "Both parents heterozygous for the gene in question",
      "Both parents homozygous dominant for the gene in question"
     ],
     "answer": "C",
     "why": "A 3:1 ratio appears when both parents carry one recessive allele, so each child has a ¼ chance of being homozygous recessive.",
     "option_words": [
      7,
      8,
      8,
      9
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "WwGg expected number",
     "stem": "A WwGg by WwGg cross produces 400 offspring. How many are expected to be wwgg?",
     "options": [
      "Fifty, because one sixteenth of four hundred",
      "One hundred, because one sixteenth of four hundred",
      "Twenty-five, because one eighth of four hundred",
      "Twenty-five, because one sixteenth of four hundred"
     ],
     "answer": "D",
     "why": "Each gene gives a ¼ chance of the recessive homozygote, so ¼ × ¼ = 1/16, and 400 × 1/16 = 25.",
     "option_words": [
      7,
      8,
      7,
      7
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "BbTt cross",
     "stem": "A BbTt by BBtt cross is made. What phenotype ratio is expected?",
     "options": [
      "One to one, because every offspring carries at least one B",
      "Three to one, because every offspring carries at least one B",
      "Nine to three to three to one, because two genes are involved",
      "All the same, because every offspring carries at least one B"
     ],
     "answer": "A",
     "why": "Bb × BB makes every offspring B_, while Tt × tt splits half Tt and half tt, so the two phenotypes appear one to one.",
     "option_words": [
      11,
      11,
      12,
      11
     ]
    }
   ],
   "answer_balance": {
    "A": 9,
    "B": 8,
    "C": 8,
    "D": 8
   }
  },
  {
   "set": 3,
   "generated": "2026-12-09",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Recessive signature",
     "stem": "A trait appears in a child whose two parents are unaffected. Which mode does this prove?",
     "options": [
      "Recessive, because the allele hid in both parents",
      "Dominant, because the allele hid in both parents",
      "Y-linked, because only one parent carries the allele",
      "Mitochondrial, because only one parent carries the allele"
     ],
     "answer": "A",
     "why": "A dominant allele cannot hide; when neither parent shows the trait but a child does, both parents must be carriers.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Dominant signature",
     "stem": "Every affected person in a pedigree has an affected parent. Which mode does this fit?",
     "options": [
      "Recessive, because the allele never skips a generation",
      "Dominant, because the allele never skips a generation",
      "Mitochondrial, because fathers transmit it to sons",
      "Y-linked, because every affected parent is male"
     ],
     "answer": "B",
     "why": "Continuous vertical transmission is the signature of a dominant allele, which shows whenever it is present.",
     "option_words": [
      8,
      8,
      7,
      7
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "X-linked recessive",
     "stem": "Only males are affected and no affected father has an affected son. Which mode fits?",
     "options": [
      "X-linked dominant, transmitted by carrier mothers",
      "Autosomal recessive, transmitted by carrier mothers",
      "X-linked recessive, transmitted by carrier mothers",
      "Autosomal dominant, transmitted by carrier mothers"
     ],
     "answer": "C",
     "why": "Fathers give sons a Y, so an X-linked allele cannot pass father to son; affected males inherit it from carrier mothers.",
     "option_words": [
      6,
      6,
      6,
      6
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "X-linked dominant",
     "stem": "An affected father has four daughters, all affected, and three sons, none affected. Which mode fits?",
     "options": [
      "X-linked recessive, because daughters inherit his only X",
      "Autosomal dominant, because half the children are affected",
      "Y-linked, because only his sons could inherit the allele",
      "X-linked dominant, because daughters inherit his only X"
     ],
     "answer": "D",
     "why": "A dominant allele on his single X reaches every daughter, and sons receive the unaffected Y, which is diagnostic.",
     "option_words": [
      8,
      8,
      9,
      8
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "Y-linked",
     "stem": "A trait appears in every son of an affected father and in no daughter. Which mode fits?",
     "options": [
      "Y-linked, because only males carry and transmit the Y",
      "X-linked recessive, because only males show the trait",
      "Mitochondrial, because fathers transmit it to children",
      "Autosomal dominant, because every generation is affected"
     ],
     "answer": "A",
     "why": "The Y passes from father to son only, so a Y-linked allele appears in every son and never in a daughter.",
     "option_words": [
      9,
      8,
      7,
      7
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "Mitochondrial",
     "stem": "An affected mother passes a disorder to all her children; an affected father passes it to none. Which mode?",
     "options": [
      "X-linked dominant, because mothers pass X to all children",
      "Mitochondrial, because the egg supplies all the cytoplasm",
      "Autosomal dominant, because one copy is enough to show",
      "Y-linked, because only fathers transmit the allele"
     ],
     "answer": "B",
     "why": "Mitochondria come from the egg, so maternal inheritance reaches all children while paternal mitochondria are not inherited.",
     "option_words": [
      9,
      8,
      9,
      7
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Recessive genotypes",
     "stem": "Unaffected parents have an affected child. What are the parents' genotypes?",
     "options": [
      "Both parents are homozygous for the dominant allele",
      "One parent is homozygous recessive and one is not",
      "Both parents are heterozygous carriers of the allele",
      "One parent is homozygous dominant and one is not"
     ],
     "answer": "C",
     "why": "Each parent must contribute a recessive allele, so both are Aa and neither shows the trait.",
     "option_words": [
      8,
      9,
      8,
      9
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Carrier probability",
     "stem": "An unaffected sibling of an affected child in a recessive family. What is the chance this sibling is a carrier?",
     "options": [
      "One quarter, because only one genotype class is a carrier",
      "One half, because half of all offspring are carriers",
      "One third, because only one class out of three is unaffected",
      "Two thirds, because unaffected children split one to two"
     ],
     "answer": "D",
     "why": "Among the unaffected children the ratio is 1 AA to 2 Aa, so two of every three unaffected siblings carry the allele.",
     "option_words": [
      10,
      9,
      11,
      9
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Carrier mother sons",
     "stem": "A carrier mother and an unaffected father have sons. What fraction of sons are affected by an X-linked recessive trait?",
     "options": [
      "One half, because half the sons receive her recessive X",
      "One quarter, because half the sons receive her recessive X",
      "All sons, because every son receives an X from her",
      "No sons, because the father contributes the Y chromosome"
     ],
     "answer": "A",
     "why": "Each son takes one of the mother's two X chromosomes, so half inherit the allele and show the trait.",
     "option_words": [
      10,
      10,
      10,
      9
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "Carrier mother daughters",
     "stem": "Those same parents have daughters. What fraction of the daughters are affected by the X-linked recessive trait?",
     "options": [
      "One half, because each daughter receives a normal X from her father",
      "None, because each daughter receives a normal X from her father",
      "All, because each daughter receives a normal X from her father",
      "One quarter, because each daughter receives a normal X from her father"
     ],
     "answer": "B",
     "why": "A daughter gets the father's only X, which is normal, so she can be a carrier but never affected in this cross.",
     "option_words": [
      12,
      11,
      11,
      12
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Carrier daughters",
     "stem": "A carrier mother and unaffected father have daughters. What fraction are carriers?",
     "options": [
      "One quarter, because each daughter takes one maternal X",
      "All daughters, because the mother carries the allele",
      "One half, because each daughter takes one maternal X",
      "No daughters, because the father's X is normal"
     ],
     "answer": "C",
     "why": "Half the daughters inherit the mother's recessive X and become carriers, while the rest inherit her normal X.",
     "option_words": [
      9,
      8,
      9,
      8
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Affected father",
     "stem": "An affected father with an X-linked recessive trait has daughters with a homozygous normal woman. What are the daughters?",
     "options": [
      "All affected, because they inherit his affected X",
      "Half carriers, because they inherit his affected X",
      "None carriers, because they inherit his affected X",
      "All carriers, because they inherit his affected X"
     ],
     "answer": "D",
     "why": "Daughters receive his only X, which carries the allele, but the mother's normal X keeps them unaffected, so all are carriers.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "X-linked dominant",
     "stem": "An affected mother with an X-linked dominant trait has children with an unaffected father. What fraction are affected?",
     "options": [
      "One half of all children, sons and daughters alike",
      "All daughters and no sons, whatever the father is",
      "One quarter of all children, sons and daughters alike",
      "All sons and no daughters, whatever the father is"
     ],
     "answer": "A",
     "why": "She has one affected and one normal X, so each child has a ½ chance regardless of sex; the father contributes the normal X to daughters.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Y-linked limit",
     "stem": "Why does a Y-linked trait never appear in a female?",
     "options": [
      "Females have two Y chromosomes that mask the allele",
      "Females have no Y chromosome to carry the allele",
      "Females inactivate the Y chromosome in every cell",
      "Females inherit the allele only from their mothers"
     ],
     "answer": "B",
     "why": "The allele exists only on the Y, and a female's sex chromosomes are XX, so she cannot carry or express it.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Mitochondrial limit",
     "stem": "An affected father has children with an unaffected woman. What fraction inherit his mitochondrial disorder?",
     "options": [
      "All, because he passes his mitochondria to every child",
      "Half, because each child inherits one set of mitochondria",
      "None, because sperm mitochondria are not passed on",
      "All daughters but no sons, because daughters inherit cytoplasm"
     ],
     "answer": "C",
     "why": "Mitochondria are inherited through the egg, so a father's mitochondrial mutation reaches none of his children.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "ZW system",
     "stem": "In birds, which sex chromosomes belong to which sex?",
     "options": [
      "Males are ZW and females are ZZ",
      "Males are XX and females are XY",
      "Males are XY and females are XX",
      "Males are ZZ and females are ZW"
     ],
     "answer": "D",
     "why": "Birds reverse the mammal pattern: the male is ZZ and the female is ZW, which makes the female the heterogametic sex.",
     "option_words": [
      7,
      7,
      7,
      7
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "ZW inheritance",
     "stem": "In birds, which parent's gamete determines the sex of the offspring?",
     "options": [
      "The female's, because she can contribute Z or W",
      "The male's, because he can contribute Z or W",
      "Either parent equally, because both are heterogametic",
      "Neither, because sex is set by incubation temperature"
     ],
     "answer": "A",
     "why": "The male gives Z to every offspring, so the female's Z egg or W egg decides whether the chick is ZZ or ZW.",
     "option_words": [
      9,
      9,
      7,
      8
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "ZW sex ratio",
     "stem": "A ZZ male is crossed with a ZW female. What sex ratio do the offspring show?",
     "options": [
      "All male, because the father contributes only Z sperm",
      "One to one, because the female makes equal Z and W eggs",
      "All female, because the mother contributes only W eggs",
      "Three to one male, because Z is dominant over W"
     ],
     "answer": "B",
     "why": "The female's eggs are half Z and half W, so half the offspring are ZZ sons and half ZW daughters.",
     "option_words": [
      9,
      12,
      9,
      10
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "ZW recessive",
     "stem": "A recessive allele sits on the Z chromosome of birds. Why does a daughter express it with only one copy?",
     "options": [
      "She is ZZ, so she has two Z chromosomes that mask it",
      "She has no Z chromosome, so the allele is unopposed",
      "She is ZW, so she has just one Z chromosome",
      "She inherits two W chromosomes that express the allele"
     ],
     "answer": "C",
     "why": "A ZW daughter has a single Z, so one recessive allele is enough, unlike a ZZ son who carries two copies.",
     "option_words": [
      12,
      10,
      10,
      9
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "ZW daughters",
     "stem": "A Z^B Z^b male is crossed with a Z^B W female. What phenotypes do the daughters show?",
     "options": [
      "All dominant, because the father gives a dominant Z",
      "All recessive, because the mother gives a W chromosome",
      "Half recessive and half lethal, because W carries no allele",
      "Half dominant and half recessive, because the mother gives Z or W"
     ],
     "answer": "D",
     "why": "Daughters take the father's Z, which is B or b half the time, plus W; the b daughter has no second Z to mask it.",
     "option_words": [
      9,
      9,
      10,
      12
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "ZW sons",
     "stem": "Which phenotypes appear among the sons of a Z^B Z^b male and a Z^B W female?",
     "options": [
      "All dominant, because every son carries at least one Z^B",
      "Half dominant and half recessive, because they take Z or W",
      "All recessive, because the mother contributes the allele",
      "All dominant only if the mother is homozygous dominant"
     ],
     "answer": "A",
     "why": "Sons are ZZ: one Z from the father and one from the mother, and the mother's Z^B is dominant, so all sons show it.",
     "option_words": [
      10,
      11,
      8,
      9
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "mtDNA age",
     "stem": "Why are age-related mitochondrial mutations in females more consequential for the next generation?",
     "options": [
      "Her mutations are repaired before fertilization occurs",
      "Her oocytes pass the mutations to every child she has",
      "Her mutations affect only her own somatic tissues",
      "Her mutations are removed by the father's mitochondria"
     ],
     "answer": "B",
     "why": "Oocytes are made early and carry their mitochondrial DNA forward, so mutations accumulated by the mother reach all her children.",
     "option_words": [
      7,
      10,
      8,
      8
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Paternal mtDNA",
     "stem": "Why does a father's mitochondrial mutation not reach his children?",
     "options": [
      "Sperm mitochondria are destroyed before they mutate",
      "Sperm mitochondria are inherited only by daughters",
      "Sperm contribute essentially no mitochondria to the zygote",
      "Sperm mitochondria are replaced by nuclear genes"
     ],
     "answer": "C",
     "why": "The zygote's mitochondria come from the egg, so paternal mitochondrial DNA is effectively excluded from inheritance.",
     "option_words": [
      7,
      7,
      8,
      7
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Rule out X-linked dominant",
     "stem": "An affected father has an unaffected daughter. Which mode is ruled out?",
     "options": [
      "X-linked recessive, because all his daughters would be affected",
      "Autosomal dominant, because half his daughters would be affected",
      "Mitochondrial, because all his children would be affected",
      "X-linked dominant, because all his daughters would be affected"
     ],
     "answer": "D",
     "why": "A dominant allele on his only X must reach every daughter, so one unaffected daughter rules X-linked dominant out.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Rule out recessive",
     "stem": "Both parents are affected and they have an unaffected child. Which mode is ruled out?",
     "options": [
      "Recessive, because affected parents would give all affected children",
      "Dominant, because affected parents would give all affected children",
      "X-linked recessive, because affected parents would give all affected children",
      "Y-linked, because affected fathers give affected sons always"
     ],
     "answer": "A",
     "why": "If the trait were recessive, both parents would be homozygous recessive and every child would have to be affected.",
     "option_words": [
      9,
      9,
      10,
      8
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Unaffected sibling genotype",
     "stem": "An unaffected child in a recessive pedigree has two carrier parents. What genotype is possible?",
     "options": [
      "Only homozygous dominant, because carriers show the trait",
      "Either homozygous dominant or heterozygous, in a one to two ratio",
      "Only heterozygous, because one recessive allele is present",
      "Either homozygous recessive or heterozygous, in a one to two ratio"
     ],
     "answer": "B",
     "why": "The child has no recessive phenotype, so the genotype is AA or Aa, and those classes occur one to two.",
     "option_words": [
      8,
      11,
      8,
      11
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Two carrier parents",
     "stem": "Two carriers of a recessive allele have a child. What is the chance the child is affected?",
     "options": [
      "One half, because only the homozygous recessive class is affected",
      "Three quarters, because only the homozygous recessive class is affected",
      "One quarter, because only the homozygous recessive class is affected",
      "None, because both parents are phenotypically normal"
     ],
     "answer": "C",
     "why": "Aa × Aa gives ¼ aa, and only that class lacks a dominant allele to prevent the disorder.",
     "option_words": [
      10,
      10,
      10,
      7
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Two children",
     "stem": "Two carriers have two children. What is the chance both are affected?",
     "options": [
      "One eighth, because the two conceptions are independent",
      "One quarter, because the two conceptions are independent",
      "One half, because the two conceptions are independent",
      "One sixteenth, because the two conceptions are independent"
     ],
     "answer": "D",
     "why": "Each child has a ¼ chance and neither outcome changes the other, so the joint probability is 1/16.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Allele source",
     "stem": "An affected son has an X-linked recessive trait. Where did his allele come from?",
     "options": [
      "His mother, because his X chromosome is maternal",
      "His father, because his X chromosome is paternal",
      "Either parent, because both give him an X chromosome",
      "A new mutation, because his mother is unaffected"
     ],
     "answer": "A",
     "why": "Sons receive Y from the father and X from the mother, so an X-linked allele always traces through the mother.",
     "option_words": [
      8,
      8,
      9,
      8
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Mito vs X-linked",
     "stem": "How does mitochondrial inheritance differ from X-linked inheritance?",
     "options": [
      "Fathers pass mitochondria but no X to daughters",
      "Fathers pass X to daughters but pass no mitochondria",
      "Mothers pass neither X nor mitochondria to sons",
      "Mothers pass mitochondria only to their daughters"
     ],
     "answer": "B",
     "why": "Both are maternal in effect for sons, but a father still gives his daughters an X, while he gives no mitochondria to anyone.",
     "option_words": [
      8,
      9,
      8,
      7
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Y vs X-linked",
     "stem": "An affected father passes a trait to every son. How do you tell Y-linked from X-linked recessive?",
     "options": [
      "Y-linked affects about half the sons; X-linked recessive affects all",
      "Y-linked is passed through daughters; X-linked recessive is not",
      "Y-linked affects all sons; X-linked recessive affects about half",
      "Y-linked shows in both sexes; X-linked recessive only in males"
     ],
     "answer": "C",
     "why": "An X-linked recessive allele from an affected father goes to daughters, not sons, so all sons affected means Y-linked.",
     "option_words": [
      10,
      9,
      9,
      10
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Dominant probability",
     "stem": "An affected heterozygote for an autosomal dominant trait has children with an unaffected partner. What fraction of children are affected?",
     "options": [
      "One quarter, because each child inherits one allele from each parent",
      "All children, because the trait is dominant and never skips",
      "None, because the unaffected parent masks the allele",
      "One half, because each child inherits one allele from each parent"
     ],
     "answer": "D",
     "why": "The affected parent has one dominant and one recessive allele, so each child has a ½ chance of inheriting the dominant one.",
     "option_words": [
      11,
      10,
      8,
      11
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Sex bias reading",
     "stem": "Females are affected about twice as often as males in a pedigree. Which mode does that suggest?",
     "options": [
      "X-linked dominant, because affected fathers reach every daughter",
      "X-linked recessive, because affected fathers reach every daughter",
      "Y-linked, because affected fathers reach every daughter",
      "Autosomal recessive, because affected fathers reach every daughter"
     ],
     "answer": "A",
     "why": "An affected father passes an X-linked dominant allele to all daughters and no sons, which skews the sex ratio toward females.",
     "option_words": [
      8,
      8,
      7,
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
  },
  {
   "set": 4,
   "generated": "2026-12-09",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Linked genes",
     "stem": "Linked genes are best described as which of the following?",
     "options": [
      "Genes sitting close together on the same chromosome",
      "Genes on different chromosomes that assort freely",
      "Alleles at one locus on a pair of homologs",
      "Genes on the X and Y that pair during meiosis"
     ],
     "answer": "A",
     "why": "Physical proximity on one chromosome is what makes them travel together and depart from independent assortment.",
     "option_words": [
      8,
      7,
      9,
      10
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Independent assortment fails",
     "stem": "Why do linked genes fail to assort independently?",
     "options": [
      "The genes are too far apart for crossing over to occur",
      "The chromosome carrying both is inherited as one unit",
      "The genes sit on two different homologous chromosomes",
      "The alleles are identical, so no assortment is possible"
     ],
     "answer": "B",
     "why": "Independent assortment requires genes on separate chromosomes, but linked genes ride the same chromosome into a gamete.",
     "option_words": [
      11,
      9,
      8,
      9
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Distance effect",
     "stem": "As the distance between two linked genes increases, what happens to the crossover chance?",
     "options": [
      "It decreases, so recombination frequency falls",
      "It stays the same, so recombination frequency is fixed",
      "It increases, so recombination frequency rises",
      "It becomes zero once the genes pass the centromere"
     ],
     "answer": "C",
     "why": "More physical room between two loci means more places a crossover can fall, so they recombine more often.",
     "option_words": [
      6,
      9,
      6,
      9
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Recombinant identification",
     "stem": "In a testcross for two linked genes, how do you identify the recombinant offspring?",
     "options": [
      "They are the two most numerous phenotype classes",
      "They are the classes with the dominant phenotype",
      "They are the classes with equal numbers of males females",
      "They are the two least numerous phenotype classes"
     ],
     "answer": "D",
     "why": "Crossing over is a minority event, so parental combinations dominate and the rare classes are the recombinants.",
     "option_words": [
      8,
      8,
      10,
      8
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "RF formula",
     "stem": "Which formula gives recombination frequency?",
     "options": [
      "Recombinants divided by total offspring, times 100",
      "Parentals divided by total offspring, times 100",
      "Recombinants divided by parentals, times 100",
      "Total offspring divided by recombinants, times 100"
     ],
     "answer": "A",
     "why": "RF is the proportion of offspring carrying new allele combinations, expressed as a percentage of all offspring.",
     "option_words": [
      7,
      7,
      6,
      7
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "RF calculation",
     "stem": "A testcross gives 430, 450, 65 and 55 offspring. What is the recombination frequency?",
     "options": [
      "Twenty-four percent, because 120 divided by 1,000 is 0.24",
      "Twelve percent, because 120 divided by 1,000 is 0.12",
      "Six percent, because 120 divided by 1,000 is 0.06",
      "Fifty percent, because 120 divided by 1,000 is 0.50"
     ],
     "answer": "B",
     "why": "The rare classes are 65 and 55, so recombinants total 120 of 1,000, which is 12 percent.",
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
     "unit": "Map unit",
     "stem": "What does one map unit represent?",
     "options": [
      "Ten percent recombination between two loci",
      "One crossover in every meiosis that occurs",
      "One percent recombination between two loci",
      "One percent of a chromosome's physical length"
     ],
     "answer": "C",
     "why": "Map units come from recombination data, so 1 map unit equals a 1 percent recombinant frequency.",
     "option_words": [
      6,
      7,
      6,
      7
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Map unit conversion",
     "stem": "A recombination frequency of 18 percent corresponds to which map distance?",
     "options": [
      "One point eight map units, from ten percent per unit",
      "Thirty-six map units, because two chromatids are involved",
      "Nine map units, because half the chromatids cross over",
      "Eighteen map units, because one percent is one map unit"
     ],
     "answer": "D",
     "why": "The conversion is direct: 1 percent recombination equals 1 map unit, so 18 percent is 18 map units.",
     "option_words": [
      10,
      8,
      9,
      10
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Map unit meaning",
     "stem": "What do map units actually measure?",
     "options": [
      "Relative distance and order along a chromosome",
      "Exact base-pair distance between two loci",
      "The number of genes between two loci",
      "The physical length of the chromosome in microns"
     ],
     "answer": "A",
     "why": "Recombination gives relative spacing, not base pairs, which is why a map unit is a genetic rather than physical unit.",
     "option_words": [
      7,
      6,
      7,
      8
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "Gene order",
     "stem": "Recombination frequencies are A-B 8 percent, B-C 12 percent and A-C 20 percent. What is the order?",
     "options": [
      "A then C then B, with C in the middle",
      "A then B then C, with B in the middle",
      "B then A then C, with A in the middle",
      "C then A then B, with A in the middle"
     ],
     "answer": "B",
     "why": "The two smallest distances share B, and 8 plus 12 equals 20, so B sits between A and C.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Gene order logic",
     "stem": "When ordering three genes, which pair should be farthest apart?",
     "options": [
      "The two genes closest to the centromere, whatever their distance",
      "The two genes that are both dominant in the cross",
      "The two outside genes, whose distance is roughly the sum",
      "The two genes with the lowest recombination frequency"
     ],
     "answer": "C",
     "why": "The outside pair spans the other two, so its recombination frequency is the largest of the three pairwise values.",
     "option_words": [
      10,
      10,
      10,
      8
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Ordering rule",
     "stem": "Two pairwise distances add up to the third. What does that tell you?",
     "options": [
      "The middle gene is absent from both smaller distances",
      "The three genes sit on three different chromosomes",
      "The largest distance must be wrong and should be discarded",
      "The middle gene is shared by both smaller distances"
     ],
     "answer": "D",
     "why": "Additivity is the signature of a linear order, and the gene appearing in both small distances is the one in the middle.",
     "option_words": [
      9,
      8,
      10,
      9
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Fifty percent ceiling",
     "stem": "A recombination frequency of 50 percent between two genes means which of the following?",
     "options": [
      "The genes behave as if they were on separate chromosomes",
      "The genes are extremely close on the same chromosome",
      "The genes cannot recombine during meiosis at all",
      "The genes must be on the same chromosome but inverted"
     ],
     "answer": "A",
     "why": "Fifty percent is what independent assortment produces, so at that value linkage is genetically invisible.",
     "option_words": [
      10,
      9,
      8,
      10
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Double crossovers",
     "stem": "Why can recombination frequency underestimate the distance between two distant genes?",
     "options": [
      "Double crossovers create extra recombinant classes and inflate the count",
      "Double crossovers restore the parental combination and go uncounted",
      "Crossing over cannot occur between genes far apart on a chromosome",
      "Distant genes are protected from crossing over by the centromere"
     ],
     "answer": "B",
     "why": "Two crossovers between the same pair put the original alleles back together, so those offspring look parental.",
     "option_words": [
      10,
      9,
      11,
      10
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Crossing over site",
     "stem": "Where and when does crossing over occur?",
     "options": [
      "Prophase II, between sister chromatids of one chromosome",
      "Metaphase I, between homologous chromosomes at the plate",
      "Prophase I, between non-sister chromatids of homologs",
      "Anaphase II, between chromatids moving to opposite poles"
     ],
     "answer": "C",
     "why": "Crossing over happens at chiasmata during synapsis in prophase I, exchanging segments between non-sister chromatids.",
     "option_words": [
      8,
      8,
      7,
      8
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Testcross use",
     "stem": "Why is a testcross used to measure recombination frequency?",
     "options": [
      "The recessive parent contributes dominant alleles that mask the offspring",
      "It doubles the number of recombinants so the frequency is easier",
      "It prevents crossing over from occurring during meiosis",
      "The recessive parent contributes only recessive alleles, so phenotypes reveal gametes"
     ],
     "answer": "D",
     "why": "With a homozygous recessive partner, each offspring's phenotype directly reports the gamete from the heterozygous parent.",
     "option_words": [
      10,
      11,
      8,
      11
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Recombinant rarity",
     "stem": "Why are recombinant offspring a minority in a cross between linked genes?",
     "options": [
      "A crossover must fall between the two loci to separate them",
      "Crossing over happens in every meiosis between the loci",
      "Recombinant gametes are produced but cannot be fertilized",
      "Recombinant offspring die before they can be counted"
     ],
     "answer": "A",
     "why": "Only meioses with a crossover in that interval produce recombinants, so the class stays small when the genes are close.",
     "option_words": [
      11,
      9,
      8,
      8
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "Sordaria spores",
     "stem": "How does one Sordaria ascus come to hold eight spores?",
     "options": [
      "Two mitoses give eight nuclei after the zygote forms",
      "Meiosis gives four nuclei, then one mitosis doubles them",
      "Meiosis gives eight nuclei with no mitosis involved",
      "Two meioses give eight nuclei inside the ascus"
     ],
     "answer": "B",
     "why": "The zygote undergoes meiosis to four haploid nuclei, and a single mitotic division produces the eight ascospores.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Sordaria 4:4",
     "stem": "An ascus shows four spores of one color followed by four of the other. What does this mean?",
     "options": [
      "Crossing over occurred between the gene and the centromere",
      "Two crossovers occurred between the gene and the centromere",
      "No crossing over occurred between the gene and the centromere",
      "The gene is located on a different chromosome from the centromere"
     ],
     "answer": "C",
     "why": "The alleles separated at the first division, so the two blocks stayed intact, which is first-division segregation.",
     "option_words": [
      9,
      9,
      10,
      11
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Sordaria 2:2:2:2",
     "stem": "An ascus shows pairs in the pattern 2:2:2:2. What does this indicate?",
     "options": [
      "No crossing over occurred, giving first-division segregation",
      "The spores were rearranged by the mitotic division",
      "The gene is not linked to its centromere",
      "Crossing over occurred, so segregation is second division"
     ],
     "answer": "D",
     "why": "Alternating pairs mean the alleles did not separate until meiosis II, which only happens when a crossover split them.",
     "option_words": [
      7,
      8,
      8,
      8
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Sordaria 2:4:2",
     "stem": "An ascus shows the pattern 2:4:2. What is the correct conclusion?",
     "options": [
      "Crossing over occurred, so this counts as second-division segregation",
      "No crossing over occurred, so this counts as first-division segregation",
      "The ascus contains eight spores from two separate meioses",
      "The spore-color gene is on the same chromosome as the mating type"
     ],
     "answer": "A",
     "why": "The central block of four is the product of a crossover, so this ascus is scored with the second-division class.",
     "option_words": [
      9,
      10,
      9,
      12
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Segregation terms",
     "stem": "Which pair of terms matches first-division and second-division segregation?",
     "options": [
      "4:4 is second division; 2:2:2:2 and 2:4:2 are first division",
      "4:4 is first division; 2:2:2:2 and 2:4:2 are second division",
      "4:4 and 2:4:2 are first division; 2:2:2:2 is second division",
      "2:2:2:2 is first division; 4:4 and 2:4:2 are second division"
     ],
     "answer": "B",
     "why": "The clean 4:4 block means the alleles parted at meiosis I, while any split pattern means they parted at meiosis II.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Centromere distance formula",
     "stem": "Which formula gives the distance from a spore-color gene to its centromere?",
     "options": [
      "Second-division asci divided by total asci, times 100",
      "Half of first-division asci divided by total asci, times 100",
      "Half of second-division asci divided by total asci, times 100",
      "First-division asci divided by total asci, times 100"
     ],
     "answer": "C",
     "why": "Only half the products of a crossover are recombinant, so the second-division fraction is halved before converting.",
     "option_words": [
      8,
      10,
      10,
      8
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Centromere calculation",
     "stem": "Of 200 asci, 64 show second-division segregation. What is the gene-to-centromere distance?",
     "options": [
      "Thirty-two map units, from 64 over 200",
      "Sixty-four map units, from half of 64 over 200",
      "Eight map units, from half of 64 over 200",
      "Sixteen map units, from half of 64 over 200"
     ],
     "answer": "D",
     "why": "64/200 = 0.32, and halving gives 0.16, which is 16 percent recombination and therefore 16 map units.",
     "option_words": [
      7,
      9,
      9,
      9
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Why the half",
     "stem": "Why is the second-division fraction halved when computing centromere distance?",
     "options": [
      "Only two of the four chromatids take part in a crossover",
      "Only one of the four chromatids takes part in a crossover",
      "All four chromatids take part, but only two are counted",
      "The mitotic division removes half the recombinant spores"
     ],
     "answer": "A",
     "why": "A crossover involves two non-sister chromatids, so half of its products are non-recombinant and the raw fraction overstates distance.",
     "option_words": [
      11,
      11,
      10,
      8
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Sordaria lifecycle",
     "stem": "What is the correct order of events in Sordaria?",
     "options": [
      "Zygote, mitosis, meiosis with crossing over, eight ascospores",
      "Zygote, meiosis with crossing over, mitosis, eight ascospores",
      "Meiosis, fertilization, mitosis, four ascospores",
      "Mitosis, zygote formation, meiosis, eight ascospores"
     ],
     "answer": "B",
     "why": "The diploid zygote is the only diploid stage: meiosis follows at once, then one mitosis doubles four nuclei to eight spores.",
     "option_words": [
      8,
      8,
      5,
      6
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Which chromatids",
     "stem": "How does an ascus pattern tell you which chromatids crossed over?",
     "options": [
      "The number of spores records how many crossovers occurred",
      "The ascus length records the distance to the centromere",
      "The spore color order records where the allele blocks separated",
      "The spore size records which parent contributed the allele"
     ],
     "answer": "C",
     "why": "Because spores keep their positions, a split pattern shows that two of four chromatids exchanged segments before meiosis II.",
     "option_words": [
      9,
      9,
      10,
      9
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "More second division",
     "stem": "One gene shows 40 percent second-division asci and another shows 10 percent. What follows?",
     "options": [
      "The first gene is closer to its centromere than the second",
      "Both genes are equally distant from their centromeres",
      "The first gene is not linked to any centromere at all",
      "The first gene is farther from its centromere than the second"
     ],
     "answer": "D",
     "why": "Second-division segregation rises with the distance between the gene and the centromere, so 40 percent means farther away.",
     "option_words": [
      11,
      8,
      11,
      11
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Near centromere",
     "stem": "A gene sits very close to its centromere. What ascus pattern should dominate?",
     "options": [
      "Mostly 4:4 asci, because crossovers rarely fall in that interval",
      "Mostly 2:2:2:2 asci, because crossovers often fall in that interval",
      "Equal numbers of 4:4 and 2:4:2 asci, at random",
      "No asci can form, because the gene cannot recombine"
     ],
     "answer": "A",
     "why": "With almost no distance between the gene and the centromere, a crossover rarely separates them, so first-division segregation dominates.",
     "option_words": [
      10,
      10,
      9,
      9
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "RF ceiling logic",
     "stem": "Why can recombination frequency never exceed 50 percent for two linked genes?",
     "options": [
      "Beyond that value the genes must be on separate chromosomes",
      "Beyond that value the genes are indistinguishable from unlinked genes",
      "Beyond that value crossing over stops occurring entirely",
      "Beyond that value the genes are too close to recombine"
     ],
     "answer": "B",
     "why": "Fifty percent is the random maximum produced by independent assortment, so any higher value is not measurable as linkage.",
     "option_words": [
      10,
      10,
      8,
      10
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Linked versus unlinked",
     "stem": "Two genes on different chromosomes give what recombination frequency?",
     "options": [
      "Twenty-five percent, because there are four gamete types",
      "Zero percent, because they never recombine together",
      "Fifty percent, because they assort independently",
      "One hundred percent, because all gametes are recombinant"
     ],
     "answer": "C",
     "why": "Genes on separate chromosomes produce parental and recombinant classes in equal proportions, which is 50 percent.",
     "option_words": [
      8,
      7,
      6,
      8
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Distant linkage",
     "stem": "Two genes on the same chromosome are very far apart. What is observed?",
     "options": [
      "A recombination frequency near 0 percent, as if identical",
      "A recombination frequency above 50 percent, as if unlinked",
      "A recombination frequency that varies with the sex of the parent",
      "A recombination frequency near 50 percent, as if unlinked"
     ],
     "answer": "D",
     "why": "Multiple crossovers scramble the combinations, so distant linked genes saturate near the independent assortment value.",
     "option_words": [
      9,
      9,
      11,
      9
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Map construction",
     "stem": "You have A-B 10, B-C 4 and A-C 14 map units. Which map is correct?",
     "options": [
      "A at 0, B at 10 and C at 14 map units",
      "A at 0, C at 10 and B at 14 map units",
      "B at 0, A at 10 and C at 14 map units",
      "C at 0, B at 10 and A at 14 map units"
     ],
     "answer": "A",
     "why": "The order is A-B-C from the additivity, so B sits 10 units from A and C sits 4 beyond B, at 14.",
     "option_words": [
      12,
      12,
      12,
      12
     ]
    }
   ],
   "answer_balance": {
    "A": 9,
    "B": 8,
    "C": 8,
    "D": 8
   }
  },
  {
   "set": 5,
   "generated": "2026-12-09",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Anaphase I nondisjunction",
     "stem": "Nondisjunction happens in anaphase I. What gametes come from that meiosis?",
     "options": [
      "Two with an extra chromosome and two missing one",
      "Four gametes each carrying one extra chromosome copy",
      "Four gametes each missing one chromosome copy",
      "Two normal gametes and two with an extra chromosome"
     ],
     "answer": "A",
     "why": "Both homologs go to one pole, so after meiosis II the products are two n+1 and two n-1 gametes.",
     "option_words": [
      9,
      8,
      7,
      9
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Anaphase II nondisjunction",
     "stem": "Nondisjunction happens in anaphase II of one meiosis. What gametes result?",
     "options": [
      "Two with an extra chromosome and two missing one",
      "Two normal, one with an extra and one missing",
      "Four gametes each carrying one extra chromosome copy",
      "Four gametes each missing one chromosome copy"
     ],
     "answer": "B",
     "why": "Only the affected sister pair misbehaves, so two products are normal and the other two are n+1 and n-1.",
     "option_words": [
      9,
      9,
      8,
      7
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Comparing divisions",
     "stem": "How do gamete counts distinguish anaphase I from anaphase II nondisjunction?",
     "options": [
      "Anaphase I gives two abnormal gametes; anaphase II gives four",
      "Both divisions give four abnormal gametes, so counts cannot tell",
      "Anaphase I gives four abnormal gametes; anaphase II gives two",
      "Anaphase I gives only n+1 gametes; anaphase II gives only n-1"
     ],
     "answer": "C",
     "why": "Meiosis I nondisjunction ruins both products of that division, while meiosis II affects only one of the two cells.",
     "option_words": [
      10,
      10,
      10,
      11
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Forty-five chromosomes",
     "stem": "A zygote has 45 chromosomes. What produced it?",
     "options": [
      "A gamete with one extra chromosome fused with a normal gamete",
      "Two gametes each missing one chromosome fused together",
      "A zygote lost a chromosome during its first mitosis",
      "A gamete missing one chromosome fused with a normal gamete"
     ],
     "answer": "D",
     "why": "A 22-chromosome gamete plus a normal 23-chromosome gamete gives 45, which is a monosomy.",
     "option_words": [
      11,
      8,
      9,
      10
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "Forty-seven chromosomes",
     "stem": "A zygote has 47 chromosomes with three copies of one chromosome. What produced it?",
     "options": [
      "An n+1 gamete fused with a normal n gamete",
      "An n-1 gamete fused with a normal n gamete",
      "Two normal gametes fused and then lost a chromosome",
      "An n+1 gamete fused with another n+1 gamete"
     ],
     "answer": "A",
     "why": "One extra chromosome in a gamete gives a trisomic zygote, which is the usual route to trisomy 21.",
     "option_words": [
      9,
      9,
      9,
      8
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "Turner",
     "stem": "Which karyotype describes Turner syndrome?",
     "options": [
      "XXY, a male with an extra sex chromosome",
      "X0, a female missing one sex chromosome",
      "XXX, a female with an extra sex chromosome",
      "XYY, a male with an extra Y chromosome"
     ],
     "answer": "B",
     "why": "Turner is 45 chromosomes with a single X, and it is the only human monosomy that survives to birth.",
     "option_words": [
      8,
      7,
      8,
      8
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Klinefelter",
     "stem": "Which karyotype describes Klinefelter syndrome?",
     "options": [
      "X0, a female missing one sex chromosome",
      "XXX, a female with an extra X chromosome",
      "XXY, a male with an extra X chromosome",
      "XYY, a male with an extra Y chromosome"
     ],
     "answer": "C",
     "why": "An extra X in a male is Klinefelter, 47 chromosomes, and the course notes it has no well-defined syndrome.",
     "option_words": [
      7,
      8,
      8,
      8
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Trisomy 21",
     "stem": "How many chromosomes does a person with Down syndrome have?",
     "options": [
      "Forty-five, with one copy of chromosome 21",
      "Forty-six, with two copies of chromosome 21",
      "Sixty-nine, with three complete chromosome sets",
      "Forty-seven, with three copies of chromosome 21"
     ],
     "answer": "D",
     "why": "Trisomy 21 is one extra chromosome rather than an extra whole set, so the count is 47.",
     "option_words": [
      7,
      7,
      6,
      7
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Karyotype sex",
     "stem": "How do you read biological sex from a karyotype?",
     "options": [
      "Look at the sex chromosomes: XX is female and XY male",
      "Count the total chromosomes: 46 is female and 47 male",
      "Look at chromosome 21: two copies is male and three female",
      "Count the autosomes: 22 pairs is male and 23 female"
     ],
     "answer": "A",
     "why": "Sex is read from the sex chromosome pair, while total count and the autosomes reveal aneuploidies.",
     "option_words": [
      11,
      10,
      11,
      10
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "Aneuploidy",
     "stem": "What is the difference between aneuploidy and polyploidy?",
     "options": [
      "Aneuploidy is extra whole sets; polyploidy is one extra chromosome",
      "Aneuploidy is one extra or missing chromosome; polyploidy adds sets",
      "Aneuploidy occurs only in plants; polyploidy only in animals",
      "Aneuploidy is always lethal; polyploidy is always viable"
     ],
     "answer": "B",
     "why": "Aneuploidy changes a single chromosome count, 2n±1, while polyploidy multiplies the whole set to 3n or 4n.",
     "option_words": [
      10,
      10,
      9,
      8
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Monosomy",
     "stem": "A zygote has only one copy of a chromosome instead of two. What is this called?",
     "options": [
      "Trisomy, written 2n minus one",
      "Triploidy, written 2n minus one",
      "Monosomy, written 2n minus one",
      "Haploidy, written 2n minus one"
     ],
     "answer": "C",
     "why": "Monosomy is the loss of one chromosome, which in humans is almost always lethal except for X0.",
     "option_words": [
      5,
      5,
      5,
      5
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Trisomy source",
     "stem": "Which gamete produces a trisomic zygote?",
     "options": [
      "A gamete missing one chromosome, n minus one",
      "A normal gamete fusing with another normal gamete",
      "A gamete carrying two complete sets of chromosomes",
      "A gamete with an extra chromosome, n+1"
     ],
     "answer": "D",
     "why": "Trisomy requires one extra chromosome, so the contributing gamete is n+1 rather than n-1.",
     "option_words": [
      8,
      8,
      8,
      7
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Maternal age",
     "stem": "Trisomy 21 rises with maternal age. How does the course describe this?",
     "options": [
      "A correlation whose underlying mechanism is not fully explained",
      "A proven direct effect of maternal age on chromosome 21",
      "A correlation caused entirely by paternal age instead",
      "A claim disproven by modern screening data"
     ],
     "answer": "A",
     "why": "The association is well documented, but the reason is treated as not fully established.",
     "option_words": [
      9,
      10,
      8,
      7
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Normal male karyotype",
     "stem": "What is the chromosome complement of a normal human male?",
     "options": [
      "Forty-six chromosomes, with two X chromosomes",
      "Forty-six chromosomes, with one X and one Y",
      "Forty-seven chromosomes, with an extra X and one Y",
      "Forty-five chromosomes, with a single X chromosome"
     ],
     "answer": "B",
     "why": "A normal male has 44 autosomes plus XY, for 46 chromosomes in total.",
     "option_words": [
      6,
      8,
      9,
      7
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Chi-square purpose",
     "stem": "What question does a chi-square test answer?",
     "options": [
      "Whether the observed counts are larger than the expected counts",
      "Whether the cross was performed correctly by the student",
      "Whether observed counts deviate significantly from expected counts",
      "Whether the trait is dominant or recessive in the parents"
     ],
     "answer": "C",
     "why": "Chi-square turns the size of the deviation into a probability, which decides whether chance explains the data.",
     "option_words": [
      10,
      9,
      8,
      10
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Null hypothesis",
     "stem": "Which statement is a proper null hypothesis for a genetics cross?",
     "options": [
      "There is a significant difference between observed and expected",
      "The observed ratio is exactly equal to the expected ratio",
      "The expected ratio was calculated incorrectly by the student",
      "There is no significant difference between observed and expected"
     ],
     "answer": "D",
     "why": "The null hypothesis always claims no significant difference; the test looks for evidence strong enough to reject it.",
     "option_words": [
      9,
      10,
      9,
      9
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "H0 monohybrid",
     "stem": "What null hypothesis fits a test of a 3:1 monohybrid ratio?",
     "options": [
      "The offspring show no significant difference from 3 to 1",
      "The offspring differ significantly from a 3 to 1 ratio",
      "The offspring ratio is exactly three to one with no deviation",
      "The parents were both homozygous for the recessive allele"
     ],
     "answer": "A",
     "why": "The null states that the data are consistent with the hypothesized ratio, so the deviation is attributed to chance.",
     "option_words": [
      10,
      10,
      11,
      9
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "H0 dihybrid",
     "stem": "What null hypothesis fits a test of two genes?",
     "options": [
      "The two genes are linked on the same chromosome",
      "The two genes assort independently of each other",
      "The two genes show epistasis in the offspring",
      "The two genes are both sex-linked in the parents"
     ],
     "answer": "B",
     "why": "Independent assortment predicts 9:3:3:1, so the null hypothesis is that the genes assort independently.",
     "option_words": [
      9,
      8,
      8,
      9
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Expected values",
     "stem": "A 3:1 cross produces 800 offspring. What are the expected counts?",
     "options": [
      "Four hundred and four hundred, from one half and one half",
      "Seven hundred and one hundred, from seven eighths and one eighth",
      "Six hundred and two hundred, from three quarters and one quarter",
      "Six hundred and two hundred, from one half and one half"
     ],
     "answer": "C",
     "why": "Expected counts come from the total times each ratio fraction: 800 × 3/4 = 600 and 800 × 1/4 = 200.",
     "option_words": [
      11,
      11,
      11,
      11
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Expected dihybrid",
     "stem": "How many offspring of each class should a 9:3:3:1 cross give when the total is 1,600?",
     "options": [
      "Four hundred in each of the four categories",
      "Nine hundred, four hundred, two hundred and one hundred",
      "One thousand two hundred, two hundred, one hundred, one hundred",
      "Nine hundred, three hundred, three hundred and one hundred"
     ],
     "answer": "D",
     "why": "Multiply the total by 9/16, 3/16, 3/16 and 1/16, which gives 900, 300, 300 and 100.",
     "option_words": [
      8,
      9,
      10,
      9
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Chi-square formula",
     "stem": "Which formula gives the chi-square value?",
     "options": [
      "The sum of observed minus expected squared, divided by expected",
      "The sum of observed minus expected, divided by observed",
      "The sum of expected minus observed squared, divided by observed",
      "The sum of observed divided by expected, squared for each class"
     ],
     "answer": "A",
     "why": "Each class contributes (o − e)²/e, and the contributions are added to give the test statistic.",
     "option_words": [
      10,
      9,
      10,
      11
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Degrees of freedom",
     "stem": "How do you find degrees of freedom for a chi-square test?",
     "options": [
      "Number of individuals minus one",
      "Number of phenotypic categories minus one",
      "Number of categories multiplied by two",
      "Number of individuals divided by the categories"
     ],
     "answer": "B",
     "why": "df counts independent comparisons among categories, so it is n − 1 where n is the number of classes.",
     "option_words": [
      5,
      6,
      6,
      7
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "df monohybrid",
     "stem": "A 3:1 cross has two phenotypic categories. What is df?",
     "options": [
      "Two degrees of freedom, because there are two categories",
      "Three degrees of freedom, because there are three genotypes",
      "One degree of freedom, because there are two categories",
      "Zero degrees of freedom, because there is one gene"
     ],
     "answer": "C",
     "why": "df = categories − 1, so two phenotypic classes give df = 1.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "df dihybrid",
     "stem": "How many degrees of freedom does a four-category 9:3:3:1 cross have?",
     "options": [
      "Four degrees of freedom, because there are four categories",
      "One degree of freedom, because there are two genes",
      "Sixteen degrees of freedom, because there are sixteen boxes",
      "Three degrees of freedom, because there are four categories"
     ],
     "answer": "D",
     "why": "df = categories − 1, so four classes give df = 3 regardless of how many individuals were counted.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Critical value df1",
     "stem": "What is the critical chi-square value at df 1 and p = 0.05?",
     "options": [
      "Three point eight four, the standard cutoff for one degree",
      "Five point nine nine, the standard cutoff for one degree",
      "Seven point eight one, the standard cutoff for one degree",
      "Nine point four nine, the standard cutoff for one degree"
     ],
     "answer": "A",
     "why": "At df 1 and the usual p = 0.05 significance level, the critical value is 3.84.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Critical value df3",
     "stem": "At three degrees of freedom and p = 0.05, which critical value applies?",
     "options": [
      "Three point eight four, the cutoff for three degrees",
      "Seven point eight one, the cutoff for three degrees",
      "Five point nine nine, the cutoff for three degrees",
      "Eleven point three four, the cutoff for three degrees"
     ],
     "answer": "B",
     "why": "At df 3 the 0.05 critical value is 7.81, while 11.34 belongs to the stricter p = 0.01 level.",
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
     "unit": "Decision rule",
     "stem": "When do you reject the null hypothesis in a chi-square test?",
     "options": [
      "When chi-square is less than the critical value",
      "When the calculated chi-square comes out exactly zero",
      "When chi-square is beyond the critical value",
      "When expected values are larger than the observed values"
     ],
     "answer": "C",
     "why": "A large statistic means a large deviation, so a value at or beyond the critical threshold rejects the null.",
     "option_words": [
      8,
      8,
      7,
      9
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Chi-square 3:1",
     "stem": "800 offspring: 620 dominant and 180 recessive, expected 600 and 200. What is chi-square?",
     "options": [
      "Six point two seven, from zero point six seven",
      "Two point six seven, from three point three",
      "Zero, because the deviation is only twenty in each class",
      "Two point six seven, from zero point six seven"
     ],
     "answer": "D",
     "why": "Each class contributes 20²/600 = 0.667 and 20²/200 = 2.0, so the total is 2.67.",
     "option_words": [
      9,
      8,
      10,
      9
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Interpreting 2.67",
     "stem": "Chi-square is 2.67 with df 1, where the critical value is 3.84. What do you conclude?",
     "options": [
      "Fail to reject: data fit a 3 to 1 ratio",
      "Reject, so the data contradict a 3 to 1 ratio",
      "Fail to reject, so the data prove the genes are unlinked",
      "Reject, so the deviation is large enough to indicate linkage"
     ],
     "answer": "A",
     "why": "2.67 is below 3.84, so chance explains the deviation; failing to reject never proves the model, it only fails to contradict it.",
     "option_words": [
      10,
      10,
      11,
      10
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Chi-square rejecting case",
     "stem": "200 offspring: 130 dominant and 70 recessive, expected 150 and 50. What is chi-square?",
     "options": [
      "Two point six seven, from two point six seven plus eight",
      "Ten point six seven, from two point six seven plus eight",
      "Eight point six seven, from two point six seven plus six",
      "Ten point six seven, from eight plus two point six seven squared"
     ],
     "answer": "B",
     "why": "Each class contributes 20²/150 = 2.67 and 20²/50 = 8.0, so the total is 10.67.",
     "option_words": [
      11,
      11,
      11,
      12
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Interpreting 10.67",
     "stem": "Chi-square is 10.67 with df 1, where the critical value is 3.84. What follows?",
     "options": [
      "Fail to reject, because 10.67 exceeds the critical value",
      "Reject, because 10.67 is below the critical value",
      "Reject, because 10.67 exceeds the critical value",
      "Fail to reject, because the sample was only 200 offspring"
     ],
     "answer": "C",
     "why": "A statistic above the critical value means the deviation is too large for chance, so the null hypothesis is rejected.",
     "option_words": [
      9,
      8,
      7,
      10
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Chi-square dihybrid",
     "stem": "1,600 offspring: 1,000, 260, 240 and 100 against expected 900, 300, 300 and 100. What is chi-square with df 3?",
     "options": [
      "About twenty-eight point four, which is below 7.81",
      "About eleven point one, which exceeds 7.81",
      "About five point three, which is below 7.81",
      "About twenty-eight point four, which exceeds 7.81"
     ],
     "answer": "D",
     "why": "The four contributions are 11.1, 5.3, 12 and 0, giving 28.4, well past the df 3 critical value.",
     "option_words": [
      8,
      7,
      8,
      7
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Biological conclusion",
     "stem": "A dihybrid cross rejects the 9:3:3:1 expectation. Which conclusion is appropriate?",
     "options": [
      "The genes may be linked, epistatic or lethal",
      "The cross must have been counted incorrectly by the student",
      "The genes must assort independently, since the null was rejected",
      "The trait must be recessive, because the ratio was distorted"
     ],
     "answer": "A",
     "why": "Rejection points to a real genetic cause: linkage, sex linkage, epistasis or lethals, and small samples can also mislead.",
     "option_words": [
      8,
      10,
      10,
      10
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
   "unit": "Anaphase I nondisjunction",
   "stem": "Nondisjunction happens in anaphase I. What gametes come from that meiosis?",
   "options": [
    "Two with an extra chromosome and two missing one",
    "Four gametes each carrying one extra chromosome copy",
    "Four gametes each missing one chromosome copy",
    "Two normal gametes and two with an extra chromosome"
   ],
   "answer": "A",
   "why": "Both homologs go to one pole, so after meiosis II the products are two n+1 and two n-1 gametes.",
   "option_words": [
    9,
    8,
    7,
    9
   ]
  },
  {
   "n": 2,
   "course": "AP Biology",
   "unit": "Anaphase II nondisjunction",
   "stem": "Nondisjunction happens in anaphase II of one meiosis. What gametes result?",
   "options": [
    "Two with an extra chromosome and two missing one",
    "Two normal, one with an extra and one missing",
    "Four gametes each carrying one extra chromosome copy",
    "Four gametes each missing one chromosome copy"
   ],
   "answer": "B",
   "why": "Only the affected sister pair misbehaves, so two products are normal and the other two are n+1 and n-1.",
   "option_words": [
    9,
    9,
    8,
    7
   ]
  },
  {
   "n": 3,
   "course": "AP Biology",
   "unit": "Comparing divisions",
   "stem": "How do gamete counts distinguish anaphase I from anaphase II nondisjunction?",
   "options": [
    "Anaphase I gives two abnormal gametes; anaphase II gives four",
    "Both divisions give four abnormal gametes, so counts cannot tell",
    "Anaphase I gives four abnormal gametes; anaphase II gives two",
    "Anaphase I gives only n+1 gametes; anaphase II gives only n-1"
   ],
   "answer": "C",
   "why": "Meiosis I nondisjunction ruins both products of that division, while meiosis II affects only one of the two cells.",
   "option_words": [
    10,
    10,
    10,
    11
   ]
  },
  {
   "n": 4,
   "course": "AP Biology",
   "unit": "Forty-five chromosomes",
   "stem": "A zygote has 45 chromosomes. What produced it?",
   "options": [
    "A gamete with one extra chromosome fused with a normal gamete",
    "Two gametes each missing one chromosome fused together",
    "A zygote lost a chromosome during its first mitosis",
    "A gamete missing one chromosome fused with a normal gamete"
   ],
   "answer": "D",
   "why": "A 22-chromosome gamete plus a normal 23-chromosome gamete gives 45, which is a monosomy.",
   "option_words": [
    11,
    8,
    9,
    10
   ]
  },
  {
   "n": 5,
   "course": "AP Biology",
   "unit": "Forty-seven chromosomes",
   "stem": "A zygote has 47 chromosomes with three copies of one chromosome. What produced it?",
   "options": [
    "An n+1 gamete fused with a normal n gamete",
    "An n-1 gamete fused with a normal n gamete",
    "Two normal gametes fused and then lost a chromosome",
    "An n+1 gamete fused with another n+1 gamete"
   ],
   "answer": "A",
   "why": "One extra chromosome in a gamete gives a trisomic zygote, which is the usual route to trisomy 21.",
   "option_words": [
    9,
    9,
    9,
    8
   ]
  },
  {
   "n": 6,
   "course": "AP Biology",
   "unit": "Turner",
   "stem": "Which karyotype describes Turner syndrome?",
   "options": [
    "XXY, a male with an extra sex chromosome",
    "X0, a female missing one sex chromosome",
    "XXX, a female with an extra sex chromosome",
    "XYY, a male with an extra Y chromosome"
   ],
   "answer": "B",
   "why": "Turner is 45 chromosomes with a single X, and it is the only human monosomy that survives to birth.",
   "option_words": [
    8,
    7,
    8,
    8
   ]
  },
  {
   "n": 7,
   "course": "AP Biology",
   "unit": "Klinefelter",
   "stem": "Which karyotype describes Klinefelter syndrome?",
   "options": [
    "X0, a female missing one sex chromosome",
    "XXX, a female with an extra X chromosome",
    "XXY, a male with an extra X chromosome",
    "XYY, a male with an extra Y chromosome"
   ],
   "answer": "C",
   "why": "An extra X in a male is Klinefelter, 47 chromosomes, and the course notes it has no well-defined syndrome.",
   "option_words": [
    7,
    8,
    8,
    8
   ]
  },
  {
   "n": 8,
   "course": "AP Biology",
   "unit": "Trisomy 21",
   "stem": "How many chromosomes does a person with Down syndrome have?",
   "options": [
    "Forty-five, with one copy of chromosome 21",
    "Forty-six, with two copies of chromosome 21",
    "Sixty-nine, with three complete chromosome sets",
    "Forty-seven, with three copies of chromosome 21"
   ],
   "answer": "D",
   "why": "Trisomy 21 is one extra chromosome rather than an extra whole set, so the count is 47.",
   "option_words": [
    7,
    7,
    6,
    7
   ]
  },
  {
   "n": 9,
   "course": "AP Biology",
   "unit": "Karyotype sex",
   "stem": "How do you read biological sex from a karyotype?",
   "options": [
    "Look at the sex chromosomes: XX is female and XY male",
    "Count the total chromosomes: 46 is female and 47 male",
    "Look at chromosome 21: two copies is male and three female",
    "Count the autosomes: 22 pairs is male and 23 female"
   ],
   "answer": "A",
   "why": "Sex is read from the sex chromosome pair, while total count and the autosomes reveal aneuploidies.",
   "option_words": [
    11,
    10,
    11,
    10
   ]
  },
  {
   "n": 10,
   "course": "AP Biology",
   "unit": "Aneuploidy",
   "stem": "What is the difference between aneuploidy and polyploidy?",
   "options": [
    "Aneuploidy is extra whole sets; polyploidy is one extra chromosome",
    "Aneuploidy is one extra or missing chromosome; polyploidy adds sets",
    "Aneuploidy occurs only in plants; polyploidy only in animals",
    "Aneuploidy is always lethal; polyploidy is always viable"
   ],
   "answer": "B",
   "why": "Aneuploidy changes a single chromosome count, 2n±1, while polyploidy multiplies the whole set to 3n or 4n.",
   "option_words": [
    10,
    10,
    9,
    8
   ]
  },
  {
   "n": 11,
   "course": "AP Biology",
   "unit": "Monosomy",
   "stem": "A zygote has only one copy of a chromosome instead of two. What is this called?",
   "options": [
    "Trisomy, written 2n minus one",
    "Triploidy, written 2n minus one",
    "Monosomy, written 2n minus one",
    "Haploidy, written 2n minus one"
   ],
   "answer": "C",
   "why": "Monosomy is the loss of one chromosome, which in humans is almost always lethal except for X0.",
   "option_words": [
    5,
    5,
    5,
    5
   ]
  },
  {
   "n": 12,
   "course": "AP Biology",
   "unit": "Trisomy source",
   "stem": "Which gamete produces a trisomic zygote?",
   "options": [
    "A gamete missing one chromosome, n minus one",
    "A normal gamete fusing with another normal gamete",
    "A gamete carrying two complete sets of chromosomes",
    "A gamete with an extra chromosome, n+1"
   ],
   "answer": "D",
   "why": "Trisomy requires one extra chromosome, so the contributing gamete is n+1 rather than n-1.",
   "option_words": [
    8,
    8,
    8,
    7
   ]
  },
  {
   "n": 13,
   "course": "AP Biology",
   "unit": "Maternal age",
   "stem": "Trisomy 21 rises with maternal age. How does the course describe this?",
   "options": [
    "A correlation whose underlying mechanism is not fully explained",
    "A proven direct effect of maternal age on chromosome 21",
    "A correlation caused entirely by paternal age instead",
    "A claim disproven by modern screening data"
   ],
   "answer": "A",
   "why": "The association is well documented, but the reason is treated as not fully established.",
   "option_words": [
    9,
    10,
    8,
    7
   ]
  },
  {
   "n": 14,
   "course": "AP Biology",
   "unit": "Normal male karyotype",
   "stem": "What is the chromosome complement of a normal human male?",
   "options": [
    "Forty-six chromosomes, with two X chromosomes",
    "Forty-six chromosomes, with one X and one Y",
    "Forty-seven chromosomes, with an extra X and one Y",
    "Forty-five chromosomes, with a single X chromosome"
   ],
   "answer": "B",
   "why": "A normal male has 44 autosomes plus XY, for 46 chromosomes in total.",
   "option_words": [
    6,
    8,
    9,
    7
   ]
  },
  {
   "n": 15,
   "course": "AP Biology",
   "unit": "Chi-square purpose",
   "stem": "What question does a chi-square test answer?",
   "options": [
    "Whether the observed counts are larger than the expected counts",
    "Whether the cross was performed correctly by the student",
    "Whether observed counts deviate significantly from expected counts",
    "Whether the trait is dominant or recessive in the parents"
   ],
   "answer": "C",
   "why": "Chi-square turns the size of the deviation into a probability, which decides whether chance explains the data.",
   "option_words": [
    10,
    9,
    8,
    10
   ]
  },
  {
   "n": 16,
   "course": "AP Biology",
   "unit": "Null hypothesis",
   "stem": "Which statement is a proper null hypothesis for a genetics cross?",
   "options": [
    "There is a significant difference between observed and expected",
    "The observed ratio is exactly equal to the expected ratio",
    "The expected ratio was calculated incorrectly by the student",
    "There is no significant difference between observed and expected"
   ],
   "answer": "D",
   "why": "The null hypothesis always claims no significant difference; the test looks for evidence strong enough to reject it.",
   "option_words": [
    9,
    10,
    9,
    9
   ]
  },
  {
   "n": 17,
   "course": "AP Biology",
   "unit": "H0 monohybrid",
   "stem": "What null hypothesis fits a test of a 3:1 monohybrid ratio?",
   "options": [
    "The offspring show no significant difference from 3 to 1",
    "The offspring differ significantly from a 3 to 1 ratio",
    "The offspring ratio is exactly three to one with no deviation",
    "The parents were both homozygous for the recessive allele"
   ],
   "answer": "A",
   "why": "The null states that the data are consistent with the hypothesized ratio, so the deviation is attributed to chance.",
   "option_words": [
    10,
    10,
    11,
    9
   ]
  },
  {
   "n": 18,
   "course": "AP Biology",
   "unit": "H0 dihybrid",
   "stem": "What null hypothesis fits a test of two genes?",
   "options": [
    "The two genes are linked on the same chromosome",
    "The two genes assort independently of each other",
    "The two genes show epistasis in the offspring",
    "The two genes are both sex-linked in the parents"
   ],
   "answer": "B",
   "why": "Independent assortment predicts 9:3:3:1, so the null hypothesis is that the genes assort independently.",
   "option_words": [
    9,
    8,
    8,
    9
   ]
  },
  {
   "n": 19,
   "course": "AP Biology",
   "unit": "Expected values",
   "stem": "A 3:1 cross produces 800 offspring. What are the expected counts?",
   "options": [
    "Four hundred and four hundred, from one half and one half",
    "Seven hundred and one hundred, from seven eighths and one eighth",
    "Six hundred and two hundred, from three quarters and one quarter",
    "Six hundred and two hundred, from one half and one half"
   ],
   "answer": "C",
   "why": "Expected counts come from the total times each ratio fraction: 800 × 3/4 = 600 and 800 × 1/4 = 200.",
   "option_words": [
    11,
    11,
    11,
    11
   ]
  },
  {
   "n": 20,
   "course": "AP Biology",
   "unit": "Expected dihybrid",
   "stem": "How many offspring of each class should a 9:3:3:1 cross give when the total is 1,600?",
   "options": [
    "Four hundred in each of the four categories",
    "Nine hundred, four hundred, two hundred and one hundred",
    "One thousand two hundred, two hundred, one hundred, one hundred",
    "Nine hundred, three hundred, three hundred and one hundred"
   ],
   "answer": "D",
   "why": "Multiply the total by 9/16, 3/16, 3/16 and 1/16, which gives 900, 300, 300 and 100.",
   "option_words": [
    8,
    9,
    10,
    9
   ]
  },
  {
   "n": 21,
   "course": "AP Biology",
   "unit": "Chi-square formula",
   "stem": "Which formula gives the chi-square value?",
   "options": [
    "The sum of observed minus expected squared, divided by expected",
    "The sum of observed minus expected, divided by observed",
    "The sum of expected minus observed squared, divided by observed",
    "The sum of observed divided by expected, squared for each class"
   ],
   "answer": "A",
   "why": "Each class contributes (o − e)²/e, and the contributions are added to give the test statistic.",
   "option_words": [
    10,
    9,
    10,
    11
   ]
  },
  {
   "n": 22,
   "course": "AP Biology",
   "unit": "Degrees of freedom",
   "stem": "How do you find degrees of freedom for a chi-square test?",
   "options": [
    "Number of individuals minus one",
    "Number of phenotypic categories minus one",
    "Number of categories multiplied by two",
    "Number of individuals divided by the categories"
   ],
   "answer": "B",
   "why": "df counts independent comparisons among categories, so it is n − 1 where n is the number of classes.",
   "option_words": [
    5,
    6,
    6,
    7
   ]
  },
  {
   "n": 23,
   "course": "AP Biology",
   "unit": "df monohybrid",
   "stem": "A 3:1 cross has two phenotypic categories. What is df?",
   "options": [
    "Two degrees of freedom, because there are two categories",
    "Three degrees of freedom, because there are three genotypes",
    "One degree of freedom, because there are two categories",
    "Zero degrees of freedom, because there is one gene"
   ],
   "answer": "C",
   "why": "df = categories − 1, so two phenotypic classes give df = 1.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 24,
   "course": "AP Biology",
   "unit": "df dihybrid",
   "stem": "How many degrees of freedom does a four-category 9:3:3:1 cross have?",
   "options": [
    "Four degrees of freedom, because there are four categories",
    "One degree of freedom, because there are two genes",
    "Sixteen degrees of freedom, because there are sixteen boxes",
    "Three degrees of freedom, because there are four categories"
   ],
   "answer": "D",
   "why": "df = categories − 1, so four classes give df = 3 regardless of how many individuals were counted.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 25,
   "course": "AP Biology",
   "unit": "Critical value df1",
   "stem": "What is the critical chi-square value at df 1 and p = 0.05?",
   "options": [
    "Three point eight four, the standard cutoff for one degree",
    "Five point nine nine, the standard cutoff for one degree",
    "Seven point eight one, the standard cutoff for one degree",
    "Nine point four nine, the standard cutoff for one degree"
   ],
   "answer": "A",
   "why": "At df 1 and the usual p = 0.05 significance level, the critical value is 3.84.",
   "option_words": [
    10,
    10,
    10,
    10
   ]
  },
  {
   "n": 26,
   "course": "AP Biology",
   "unit": "Critical value df3",
   "stem": "At three degrees of freedom and p = 0.05, which critical value applies?",
   "options": [
    "Three point eight four, the cutoff for three degrees",
    "Seven point eight one, the cutoff for three degrees",
    "Five point nine nine, the cutoff for three degrees",
    "Eleven point three four, the cutoff for three degrees"
   ],
   "answer": "B",
   "why": "At df 3 the 0.05 critical value is 7.81, while 11.34 belongs to the stricter p = 0.01 level.",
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
   "unit": "Decision rule",
   "stem": "When do you reject the null hypothesis in a chi-square test?",
   "options": [
    "When chi-square is less than the critical value",
    "When the calculated chi-square comes out exactly zero",
    "When chi-square is beyond the critical value",
    "When expected values are larger than the observed values"
   ],
   "answer": "C",
   "why": "A large statistic means a large deviation, so a value at or beyond the critical threshold rejects the null.",
   "option_words": [
    8,
    8,
    7,
    9
   ]
  },
  {
   "n": 28,
   "course": "AP Biology",
   "unit": "Chi-square 3:1",
   "stem": "800 offspring: 620 dominant and 180 recessive, expected 600 and 200. What is chi-square?",
   "options": [
    "Six point two seven, from zero point six seven",
    "Two point six seven, from three point three",
    "Zero, because the deviation is only twenty in each class",
    "Two point six seven, from zero point six seven"
   ],
   "answer": "D",
   "why": "Each class contributes 20²/600 = 0.667 and 20²/200 = 2.0, so the total is 2.67.",
   "option_words": [
    9,
    8,
    10,
    9
   ]
  },
  {
   "n": 29,
   "course": "AP Biology",
   "unit": "Interpreting 2.67",
   "stem": "Chi-square is 2.67 with df 1, where the critical value is 3.84. What do you conclude?",
   "options": [
    "Fail to reject: data fit a 3 to 1 ratio",
    "Reject, so the data contradict a 3 to 1 ratio",
    "Fail to reject, so the data prove the genes are unlinked",
    "Reject, so the deviation is large enough to indicate linkage"
   ],
   "answer": "A",
   "why": "2.67 is below 3.84, so chance explains the deviation; failing to reject never proves the model, it only fails to contradict it.",
   "option_words": [
    10,
    10,
    11,
    10
   ]
  },
  {
   "n": 30,
   "course": "AP Biology",
   "unit": "Chi-square rejecting case",
   "stem": "200 offspring: 130 dominant and 70 recessive, expected 150 and 50. What is chi-square?",
   "options": [
    "Two point six seven, from two point six seven plus eight",
    "Ten point six seven, from two point six seven plus eight",
    "Eight point six seven, from two point six seven plus six",
    "Ten point six seven, from eight plus two point six seven squared"
   ],
   "answer": "B",
   "why": "Each class contributes 20²/150 = 2.67 and 20²/50 = 8.0, so the total is 10.67.",
   "option_words": [
    11,
    11,
    11,
    12
   ]
  },
  {
   "n": 31,
   "course": "AP Biology",
   "unit": "Interpreting 10.67",
   "stem": "Chi-square is 10.67 with df 1, where the critical value is 3.84. What follows?",
   "options": [
    "Fail to reject, because 10.67 exceeds the critical value",
    "Reject, because 10.67 is below the critical value",
    "Reject, because 10.67 exceeds the critical value",
    "Fail to reject, because the sample was only 200 offspring"
   ],
   "answer": "C",
   "why": "A statistic above the critical value means the deviation is too large for chance, so the null hypothesis is rejected.",
   "option_words": [
    9,
    8,
    7,
    10
   ]
  },
  {
   "n": 32,
   "course": "AP Biology",
   "unit": "Chi-square dihybrid",
   "stem": "1,600 offspring: 1,000, 260, 240 and 100 against expected 900, 300, 300 and 100. What is chi-square with df 3?",
   "options": [
    "About twenty-eight point four, which is below 7.81",
    "About eleven point one, which exceeds 7.81",
    "About five point three, which is below 7.81",
    "About twenty-eight point four, which exceeds 7.81"
   ],
   "answer": "D",
   "why": "The four contributions are 11.1, 5.3, 12 and 0, giving 28.4, well past the df 3 critical value.",
   "option_words": [
    8,
    7,
    8,
    7
   ]
  },
  {
   "n": 33,
   "course": "AP Biology",
   "unit": "Biological conclusion",
   "stem": "A dihybrid cross rejects the 9:3:3:1 expectation. Which conclusion is appropriate?",
   "options": [
    "The genes may be linked, epistatic or lethal",
    "The cross must have been counted incorrectly by the student",
    "The genes must assort independently, since the null was rejected",
    "The trait must be recessive, because the ratio was distorted"
   ],
   "answer": "A",
   "why": "Rejection points to a real genetic cause: linkage, sex linkage, epistasis or lethals, and small samples can also mislead.",
   "option_words": [
    8,
    10,
    10,
    10
   ]
  }
 ]
};
