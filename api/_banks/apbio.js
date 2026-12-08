// Offline fallback for the AP Bio deck (Unit 5 heredity). The live set is fetched from
// https://royceai.com/tutor/drill/apbio.json; this copy only serves if that fetch fails.
module.exports = {
 "id": "apbio",
 "title": "AP Biology — Unit 5 Heredity",
 "generated": "2026-12-07",
 "source": "Teacher slide decks Ch 13 (slides 1-51), Ch 14 (1-75), Ch 15 (1-49) plus Carter's Punnett practice page and 'Genetics Practice 4: Pedigrees' worksheet. Unit 5 test: Friday 2026-12-11.",
 "courses": [
  "AP Biology"
 ],
 "sets": [
  {
   "set": 1,
   "generated": "2026-12-07",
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
     "unit": "Meiosis in plants",
     "stem": "In the life cycle of a plant, what does meiosis directly produce?",
     "options": [
      "Haploid spores that divide by mitosis into a gametophyte",
      "Haploid gametes that fuse directly to form a sporophyte",
      "Diploid spores that divide by meiosis into a gametophyte",
      "Diploid gametes that divide by mitosis into a sporophyte"
     ],
     "answer": "A",
     "why": "Plants put meiosis earlier in the cycle: spores are the meiotic products, and the multicellular gametophyte is made from them by mitosis.",
     "option_words": [
      9,
      9,
      9,
      9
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
     "unit": "Mitosis limit",
     "stem": "Which statement about mitosis is correct?",
     "options": [
      "It produces genetically varied haploid cells for reproduction",
      "It pairs homologous chromosomes and exchanges their segments",
      "It halves the chromosome number in each daughter cell",
      "It produces genetically identical diploid cells for growth"
     ],
     "answer": "D",
     "why": "Mitosis is for growth and repair: no homolog pairing, no crossing over, and ploidy is unchanged in the two daughter cells.",
     "option_words": [
      8,
      8,
      9,
      8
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
     "unit": "Nuclear envelope",
     "stem": "What happens to the nuclear envelope during prophase I?",
     "options": [
      "It thickens, preventing spindle microtubules from reaching chromosomes",
      "It breaks down, allowing spindle microtubules to reach chromosomes",
      "It duplicates, producing a second envelope around each tetrad",
      "It remains intact until the end of the second division"
     ],
     "answer": "B",
     "why": "Envelope breakdown is required for microtubules to attach to kinetochores, and it occurs in prophase of both meiosis I and II.",
     "option_words": [
      8,
      9,
      9,
      10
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
   "generated": "2026-12-07",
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
     "unit": "Homozygous",
     "stem": "Which genotype is homozygous?",
     "options": [
      "Two copies of different alleles at one locus",
      "Two copies of the same allele at one locus",
      "One copy of an allele at one locus only",
      "Two alleles at two different loci on a chromosome"
     ],
     "answer": "B",
     "why": "Homozygous means identical alleles; different alleles at the same locus is the definition of heterozygous.",
     "option_words": [
      8,
      9,
      9,
      9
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
     "unit": "Gamete count",
     "stem": "How many gamete types can an AaBbCc individual produce if all three genes are unlinked?",
     "options": [
      "Six types, from two times three alleles",
      "Sixteen types, from two to the fourth power",
      "Eight types, from two to the third power",
      "Three types, from one allele per gene pair"
     ],
     "answer": "C",
     "why": "Three heterozygous pairs give 2^3 = 8 combinations, which is the same rule as independent assortment of chromosomes.",
     "option_words": [
      7,
      8,
      8,
      8
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "True-breeding genotype",
     "stem": "Which individual is true-breeding for a dominant phenotype?",
     "options": [
      "An individual heterozygous for the character",
      "An individual homozygous recessive for the character",
      "An individual heterozygous at the locus",
      "An individual homozygous dominant for the character"
     ],
     "answer": "D",
     "why": "Only the homozygote breeds true for a dominant trait; a heterozygote selfed will produce recessive offspring.",
     "option_words": [
      6,
      7,
      6,
      7
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Genotypic meaning",
     "stem": "A 1:2:1 ratio in the F2 of a monohybrid cross describes which of the following?",
     "options": [
      "Genotypes, counting homozygous dominant and recessive equally",
      "The phenotypes, counting dominant and recessive equally",
      "The gametes, counting maternal and paternal equally",
      "The chromosomes, counting homologs and chromatids equally"
     ],
     "answer": "A",
     "why": "The 1:2:1 counts AA, Aa and aa, which is why the phenotype ratio collapses to 3:1 when Aa looks like AA.",
     "option_words": [
      7,
      7,
      7,
      7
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
   "generated": "2026-12-07",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Incomplete dominance",
     "stem": "Red and white snapdragons produce pink F1 flowers. What pattern is this?",
     "options": [
      "Incomplete dominance, because the heterozygote is intermediate",
      "Codominance, because both colors are expressed separately",
      "Complete dominance, because one color masks the other",
      "Epistasis, because one gene masks a second gene's effect"
     ],
     "answer": "A",
     "why": "Incomplete dominance gives a blended heterozygote, so red x white produces pink rather than red with white patches.",
     "option_words": [
      7,
      7,
      8,
      9
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "Incomplete dominance",
     "stem": "What F2 phenotypic ratio follows a cross of two pink snapdragons?",
     "options": [
      "Three red to one white, with no pink",
      "One red to two pink to one white",
      "One red to one white with no intermediate",
      "Nine red to three pink to four white"
     ],
     "answer": "B",
     "why": "The heterozygote is its own phenotype, so the genotypic 1:2:1 survives as a phenotypic 1:2:1 instead of collapsing to 3:1.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Codominance",
     "stem": "A person with AB blood expresses both A and B carbohydrates. What pattern is this?",
     "options": [
      "Incomplete dominance, because the phenotype is intermediate",
      "Complete dominance, because both alleles mask each other",
      "Codominance, because both alleles affect the phenotype visibly",
      "Pleiotropy, because one gene affects many phenotypes"
     ],
     "answer": "C",
     "why": "Codominance puts both phenotypes side by side rather than blending them, which is the AB blood group.",
     "option_words": [
      7,
      8,
      8,
      7
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Multiple alleles",
     "stem": "How many alleles for the ABO blood group exist in the human population?",
     "options": [
      "Two alleles, written IA and IB only",
      "Four alleles, written IA, IB, i and O",
      "Six alleles, one for each possible genotype",
      "Three alleles, written IA, IB and i"
     ],
     "answer": "D",
     "why": "The ABO locus has three alleles in the population, although any one person carries only two of them.",
     "option_words": [
      7,
      8,
      7,
      7
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "ABO genotypes",
     "stem": "Which genotype produces type O blood?",
     "options": [
      "Two recessive i alleles at the ABO locus",
      "One IA allele and one i allele at the locus",
      "One IB allele and one i allele at the locus",
      "One IA allele and one IB allele at the locus"
     ],
     "answer": "A",
     "why": "Type O requires no functional A or B allele, so the genotype must be ii and both alleles are recessive.",
     "option_words": [
      8,
      10,
      10,
      10
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "ABO genotypes",
     "stem": "Which genotype produces type AB blood?",
     "options": [
      "Two IA alleles carried at the same ABO locus",
      "One IA allele with one IB allele at that locus",
      "Two recessive i alleles at the ABO locus",
      "Two IB alleles carried at the ABO locus"
     ],
     "answer": "B",
     "why": "IA and IB are codominant, so a person carrying both makes both carbohydrates and types as AB.",
     "option_words": [
      9,
      10,
      8,
      8
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Pleiotropy",
     "stem": "A single gene that produces several unrelated symptoms shows which pattern?",
     "options": [
      "Epistasis, with one gene masking a second gene",
      "Polygenic inheritance, with many genes affecting one trait",
      "Pleiotropy, with one gene affecting multiple phenotypes",
      "Codominance, with two alleles both being expressed"
     ],
     "answer": "C",
     "why": "Pleiotropy is one gene to many traits; the reverse direction, many genes to one trait, is polygenic inheritance.",
     "option_words": [
      8,
      8,
      7,
      7
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Pleiotropy",
     "stem": "Sickle-cell disease causes pain, anemia and organ damage. This illustrates which concept?",
     "options": [
      "Epistasis, because one gene alters another gene's expression",
      "Polygenic inheritance, because many genes cause one trait",
      "Incomplete dominance, because the phenotype is intermediate",
      "Pleiotropy, because one gene has many phenotypic effects"
     ],
     "answer": "D",
     "why": "One hemoglobin allele produces effects across many systems, which is the definition of pleiotropy.",
     "option_words": [
      8,
      8,
      7,
      8
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Epistasis",
     "stem": "One gene prevents a second gene from being expressed at all. What is this?",
     "options": [
      "Epistasis, where one locus alters another locus's expression",
      "Pleiotropy, where one locus affects many different traits",
      "Polygenic inheritance, where many loci affect one trait",
      "Codominance, where two alleles are both fully expressed"
     ],
     "answer": "A",
     "why": "Epistasis is interaction between loci: the masking gene overrides whether the second gene's phenotype appears.",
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
     "unit": "Epistasis",
     "stem": "In Labrador coat color, what does the E gene control?",
     "options": [
      "Which pigment color is produced in the hair",
      "Whether pigment is deposited in the hair at all",
      "How many pigment genes are carried in the genome",
      "Whether the dog carries two copies of the B gene"
     ],
     "answer": "B",
     "why": "E controls deposition and B controls color, so a bb dog is brown only if E allows pigment into the hair.",
     "option_words": [
      8,
      9,
      9,
      10
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Epistasis ratio",
     "stem": "BbEe x BbEe produces a ratio of nine black to three chocolate to four yellow. What is this?",
     "options": [
      "An unmodified 9:3:3:1 with no gene interaction at all",
      "A 1:2:1 ratio caused by incomplete dominance at E",
      "A modified 9:3:3:1 caused by epistasis at the E locus",
      "A 3:1 ratio caused by complete dominance at both loci"
     ],
     "answer": "C",
     "why": "The ee class collapses two pigment genotypes into one yellow phenotype, turning 3:3:1 into 3:4 and yielding 9:3:4.",
     "option_words": [
      9,
      9,
      10,
      10
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Polygenic inheritance",
     "stem": "Skin color varies continuously across a population. Which pattern explains this?",
     "options": [
      "Pleiotropy, with one gene adding to many traits",
      "Epistasis, with one gene masking a second gene",
      "Codominance, with two alleles both being expressed",
      "Polygenic inheritance, many genes adding to one trait"
     ],
     "answer": "D",
     "why": "Quantitative traits that vary along a continuum come from many genes with additive effects, not one locus with two alleles.",
     "option_words": [
      8,
      8,
      7,
      8
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Polygenic inheritance",
     "stem": "Height in humans is best described as which kind of character?",
     "options": [
      "A quantitative character controlled by many genes",
      "A qualitative character controlled by one gene",
      "A sex-linked character controlled by the X chromosome",
      "A cytoplasmic character inherited only from the mother"
     ],
     "answer": "A",
     "why": "Height varies continuously and is influenced by over 180 genes, which makes it the textbook polygenic character.",
     "option_words": [
      7,
      7,
      8,
      8
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Polygenic ratio",
     "stem": "In AaBbCc x AaBbCc, what fraction of offspring carry no capital alleles?",
     "options": [
      "One sixteenth, from one quarter raised to two",
      "One sixty-fourth, from one quarter raised to three",
      "One eighth, from one half raised to three",
      "One thirty-second, from one half raised to five"
     ],
     "answer": "B",
     "why": "Each gene contributes a 1/4 chance of the recessive homozygote, so three genes give (1/4)^3 = 1/64 at the extreme.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Environment",
     "stem": "Hydrangea flowers change color with soil pH at the same genotype. What does this show?",
     "options": [
      "Phenotype depends only on genotype and not environment",
      "Flower color is inherited through a cytoplasmic factor",
      "Phenotype depends on environment as well as on genotype",
      "Flower color is a polygenic character with no environment role"
     ],
     "answer": "C",
     "why": "A single genotype producing different phenotypes in different soils is the standard demonstration of environmental influence.",
     "option_words": [
      8,
      8,
      9,
      10
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Multifactorial",
     "stem": "Heart disease, cancer and diabetes are best described as which kind of trait?",
     "options": [
      "Polygenic, involving many genes and no environment",
      "Single-gene, involving one locus and no environment",
      "Sex-linked, involving genes on the X chromosome only",
      "Multifactorial, involving both genes and environment"
     ],
     "answer": "D",
     "why": "Multifactorial means genetic predisposition plus environmental triggers, which is why relatives share risk without sharing the disease.",
     "option_words": [
      7,
      7,
      8,
      6
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Dominant frequency",
     "stem": "Polydactyly is caused by a dominant allele yet occurs in about 1 in 400 births. What does this show?",
     "options": [
      "A dominant allele is not necessarily common in a population",
      "A dominant allele is always the most common in a population",
      "A recessive allele is always rarer than a dominant one",
      "A dominant allele cannot be inherited from one parent"
     ],
     "answer": "A",
     "why": "Dominance describes masking, not frequency; polydactyly is dominant and rare, which is the standard counterexample.",
     "option_words": [
      10,
      11,
      10,
      9
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "Cystic fibrosis",
     "stem": "Cystic fibrosis is inherited in which pattern and affects which structure?",
     "options": [
      "Dominant, through a defective chloride transport channel",
      "Recessive, through a defective chloride transport channel",
      "Recessive, through a defective hemoglobin protein",
      "Dominant, through an extra copy of chromosome 21"
     ],
     "answer": "B",
     "why": "CF is recessive and chloride channels fail, so chloride accumulates outside cells and mucus thickens in the lungs and gut.",
     "option_words": [
      7,
      7,
      6,
      8
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Sickle-cell",
     "stem": "How does sickle-cell disease differ between homozygotes and heterozygotes?",
     "options": [
      "Homozygotes have the trait; heterozygotes have the disease",
      "Both homozygotes and heterozygotes have the disease",
      "Homozygotes have the disease; heterozygotes have the trait",
      "Neither homozygotes nor heterozygotes show any symptoms"
     ],
     "answer": "C",
     "why": "Two sickle alleles give sickling disease, while one gives sickle-cell trait with mild or no symptoms at normal oxygen.",
     "option_words": [
      8,
      7,
      8,
      7
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Heterozygote advantage",
     "stem": "Why is the sickle-cell allele maintained at high frequency in malarial regions?",
     "options": [
      "Homozygotes resist malaria, so they survive and reproduce more",
      "The allele mutates back to normal at a very high rate",
      "The allele is dominant, so it spreads through every generation",
      "Heterozygotes resist malaria, so they survive and reproduce more"
     ],
     "answer": "D",
     "why": "Heterozygote advantage keeps a harmful allele common, because carriers have a survival edge where malaria is endemic.",
     "option_words": [
      9,
      11,
      10,
      9
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Huntington's",
     "stem": "Huntington's disease is dominant and lethal, yet the allele persists. Why?",
     "options": [
      "Symptoms appear around age 35 to 40, after reproduction",
      "Symptoms appear at birth, before any reproduction occurs",
      "The allele is recessive, so carriers pass it unnoticed",
      "The allele is carried on the Y chromosome only"
     ],
     "answer": "A",
     "why": "Late onset lets carriers have children before the disease appears, which is why a lethal dominant allele is not eliminated.",
     "option_words": [
      9,
      8,
      9,
      9
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Achondroplasia",
     "stem": "Achondroplasia is caused by a rare dominant allele. What fraction of children from Dd x dd are affected?",
     "options": [
      "One quarter, because each child inherits D with probability one quarter",
      "One half, because each child inherits D with probability one half",
      "Three quarters, because each child inherits D with probability three quarters",
      "None, because the recessive parent cannot pass the allele"
     ],
     "answer": "B",
     "why": "Dd x dd puts one D and one d in each gamete pair, so half the children inherit the dominant allele.",
     "option_words": [
      11,
      11,
      11,
      9
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "PKU",
     "stem": "Phenylketonuria is detected by newborn screening. What is its inheritance pattern?",
     "options": [
      "Dominant, appearing in heterozygotes for the allele",
      "X-linked, appearing mostly in affected sons of carriers",
      "Recessive, appearing only in homozygotes for the allele",
      "Chromosomal, from an extra copy of chromosome 21"
     ],
     "answer": "C",
     "why": "PKU is recessive and treatable by diet, which is exactly why newborns are screened before symptoms appear.",
     "option_words": [
      7,
      8,
      8,
      8
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Albinism",
     "stem": "Albinism appears only when a person carries two copies of the allele. What pattern is this?",
     "options": [
      "Dominant, so carriers are phenotypically affected",
      "Codominant, so carriers show a blended phenotype",
      "Polygenic, so carriers show a range of phenotypes",
      "Recessive, so carriers are phenotypically normal"
     ],
     "answer": "D",
     "why": "Recessive disorders show only in homozygotes, and heterozygotes are carriers whose phenotype looks normal.",
     "option_words": [
      6,
      7,
      8,
      6
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Carrier",
     "stem": "A carrier for a recessive disorder is best described as which of the following?",
     "options": [
      "A heterozygote who is phenotypically normal",
      "A homozygote who is phenotypically affected",
      "A heterozygote who is phenotypically affected",
      "A homozygote who is phenotypically normal"
     ],
     "answer": "A",
     "why": "Carriers hold one recessive allele without expressing it, which is why a recessive disorder can appear in a family with no history.",
     "option_words": [
      6,
      6,
      6,
      6
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Consanguinity",
     "stem": "Why do matings between close relatives raise the risk of recessive disorders?",
     "options": [
      "Both parents are more likely to carry two dominant alleles",
      "Both parents are more likely to carry the same rare allele",
      "The children inherit two copies of every chromosome from one parent",
      "The mutation rate rises sharply in the offspring of relatives"
     ],
     "answer": "B",
     "why": "Relatives share recent ancestors, so a rare recessive allele present in that line is likely to appear on both sides of the cross.",
     "option_words": [
      10,
      11,
      11,
      10
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Fetal testing",
     "stem": "Amniocentesis and chorionic villus sampling differ in which way?",
     "options": [
      "Amniocentesis samples placental tissue; CVS samples amniotic fluid",
      "Amniocentesis samples fetal blood; CVS samples amniotic fluid",
      "Amniocentesis samples amniotic fluid; CVS samples placental tissue",
      "Amniocentesis samples fetal tissue; CVS samples fetal blood"
     ],
     "answer": "C",
     "why": "Both collect fetal cells for karyotyping and biochemical tests, but the sampling site and the timing of the procedure differ.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Karyotyping",
     "stem": "What question does karyotyping of fetal cells answer?",
     "options": [
      "Whether the fetus carries a recessive allele at one locus",
      "Whether the parents are heterozygous for a single gene",
      "Whether the fetus will show a multifactorial disorder",
      "Whether the fetus has an abnormal chromosome number or structure"
     ],
     "answer": "D",
     "why": "Karyotyping shows whole chromosomes, so it detects trisomies and large structural changes but not point mutations.",
     "option_words": [
      10,
      9,
      8,
      10
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Recessive pattern",
     "stem": "A recessive allele is present in a family but no one shows the trait. What explains this?",
     "options": [
      "Every carrier is heterozygous and therefore phenotypically normal",
      "Every carrier is homozygous and therefore phenotypically normal",
      "The allele is dominant but suppressed by the environment",
      "The allele is on the X chromosome and stays hidden"
     ],
     "answer": "A",
     "why": "A recessive allele can travel for generations inside heterozygotes, which is why pedigrees sometimes skip generations.",
     "option_words": [
      8,
      8,
      9,
      10
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Dominant lethal rarity",
     "stem": "Why are dominant alleles that cause lethal disease so rare?",
     "options": [
      "Affected individuals are sterile but live a normal lifespan",
      "Affected individuals usually die before passing the allele on",
      "The alleles mutate into recessive alleles very rapidly",
      "The alleles are lost during crossing over in meiosis"
     ],
     "answer": "B",
     "why": "Selection removes a lethal dominant allele whenever its carriers fail to reproduce, so it persists only through new mutation or late onset.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Recessive persistence",
     "stem": "Why do recessive disorders remain in populations despite being harmful?",
     "options": [
      "Affected individuals reproduce normally and pass it on",
      "The disorders arise fresh by mutation in every generation",
      "Carriers reproduce normally and keep passing the allele on",
      "The alleles are protected from selection by being dominant"
     ],
     "answer": "C",
     "why": "Selection acts on phenotypes, and heterozygotes have no phenotype to select against, so the allele hides in carriers.",
     "option_words": [
      8,
      9,
      9,
      9
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Not polygenic",
     "stem": "Which trait is controlled by a single gene rather than many genes?",
     "options": [
      "Adult height, determined by many genes adding together",
      "Skin color, determined by many genes adding together",
      "Crop yield, determined by many genes adding together",
      "ABO blood type, determined by one gene locus"
     ],
     "answer": "D",
     "why": "ABO is one locus with three alleles; height, skin color and yield are the classic quantitative, polygenic characters.",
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
     "unit": "Phenotype definition",
     "stem": "Which statement about phenotype is most accurate?",
     "options": [
      "Phenotype reflects genotype together with the environmental history",
      "Phenotype reflects genotype alone with no environmental input",
      "Phenotype reflects environment alone with no genetic input",
      "Phenotype reflects only alleles carried on the X chromosome"
     ],
     "answer": "A",
     "why": "Phenotype includes appearance, physiology and behavior, and it is the product of both the genotype and the conditions the organism experienced.",
     "option_words": [
      8,
      8,
      8,
      9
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
   "generated": "2026-12-07",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Morgan's organism",
     "stem": "Which feature made Drosophila useful for Morgan's chromosome studies?",
     "options": [
      "Only four chromosome pairs and a two-week generation",
      "Only four chromosome pairs and a two-year generation",
      "Forty-six chromosome pairs and a two-week generation",
      "Four chromosome pairs with no visible mutant phenotypes"
     ],
     "answer": "A",
     "why": "Four pairs are few enough to follow under a microscope, and short generations produce the large families a cross needs.",
     "option_words": [
      8,
      8,
      7,
      8
     ]
    },
    {
     "n": 2,
     "course": "AP Biology",
     "unit": "White-eye cross",
     "stem": "Morgan crossed a white-eyed male with a red-eyed female. What did F2 show?",
     "options": [
      "A 3:1 red to white ratio with white eyes only in females",
      "A 3:1 red to white ratio with white eyes only in males",
      "A 1:1 red to white ratio with white eyes only in males",
      "A 9:3:3:1 ratio with white eyes appearing in both sexes"
     ],
     "answer": "B",
     "why": "The ratio was near 3:1, but every white-eyed fly was male, which placed the allele on the X chromosome.",
     "option_words": [
      12,
      12,
      12,
      10
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Wild type",
     "stem": "In Morgan's flies, the wild type refers to which phenotype?",
     "options": [
      "The mutant phenotype produced by a new laboratory cross",
      "The phenotype of flies carrying two mutant alleles",
      "The normal phenotype most common in natural populations",
      "The phenotype shown only by the male offspring"
     ],
     "answer": "C",
     "why": "Wild type is the reference phenotype, and Morgan's first mutant was white eyes instead of the wild-type red.",
     "option_words": [
      9,
      8,
      8,
      8
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "Sex chromosomes",
     "stem": "Which chromosome combination produces a human male?",
     "options": [
      "Two X chromosomes in the same zygote",
      "One X chromosome and no second sex chromosome",
      "Two Y chromosomes in the same zygote",
      "One X chromosome and one Y chromosome"
     ],
     "answer": "D",
     "why": "The Y carries SRY, so an XY zygote develops testes; XX zygotes develop ovaries.",
     "option_words": [
      7,
      8,
      7,
      7
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "SRY",
     "stem": "What does the SRY gene on the Y chromosome do?",
     "options": [
      "It triggers development of the testes in the embryo",
      "It triggers development of the ovaries in the embryo",
      "It inactivates one X chromosome in each cell",
      "It determines the number of X chromosomes inherited"
     ],
     "answer": "A",
     "why": "SRY is the sex-determining region: its product starts the pathway to testes, and the rest of male development follows from that.",
     "option_words": [
      9,
      9,
      8,
      8
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "X and Y genes",
     "stem": "How do the gene counts of the human X and Y compare?",
     "options": [
      "The X carries about 78 genes and the Y about 1,100",
      "The X carries about 1,100 genes and the Y about 78",
      "The X carries about 1,100 genes and the Y about 1,100",
      "The X carries about 78 genes and the Y about 78"
     ],
     "answer": "B",
     "why": "The Y is small and gene-poor, which is why most sex-linked traits are X-linked rather than Y-linked.",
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
     "unit": "Hemizygous",
     "stem": "A male is described as hemizygous for X-linked genes. What does that mean?",
     "options": [
      "He carries two copies of each gene on the X",
      "He carries one copy of each gene on both X and Y",
      "He carries only one copy of each gene on the X",
      "He carries no copies of the genes found on the X"
     ],
     "answer": "C",
     "why": "With one X, a single recessive allele has no partner to mask it, so the trait appears far more often in males.",
     "option_words": [
      10,
      12,
      11,
      11
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "X-linked recessive",
     "stem": "Why are X-linked recessive disorders far more common in males?",
     "options": [
      "Males need two recessive allele copies to express it",
      "Males inherit two copies of X from their mothers",
      "Males inactivate the X chromosome carrying that allele",
      "Males need only one allele copy to express it"
     ],
     "answer": "D",
     "why": "Females need two copies for the trait, but a male's single X is enough, so one carrier mother can affect half her sons.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Sex-linked transmission",
     "stem": "A father with an X-linked recessive trait has children. Which is true?",
     "options": [
      "All his daughters receive the allele; no son receives it",
      "All his sons receive the allele; no daughter receives it",
      "All his sons and daughters receive the allele equally",
      "Neither sons nor daughters can receive the allele from him"
     ],
     "answer": "A",
     "why": "Daughters get his X, sons get his Y, so an X-linked allele passes from father to daughters and never to sons.",
     "option_words": [
      10,
      10,
      9,
      10
     ]
    },
    {
     "n": 10,
     "course": "AP Biology",
     "unit": "X-linked examples",
     "stem": "Which trio of disorders is X-linked recessive in humans?",
     "options": [
      "Color blindness, cystic fibrosis and phenylketonuria",
      "Color blindness, Duchenne dystrophy and hemophilia",
      "Hemophilia, Huntington's disease and achondroplasia",
      "Duchenne muscular dystrophy, albinism and PKU"
     ],
     "answer": "B",
     "why": "The three classic X-linked recessives are color blindness, Duchenne and hemophilia; CF, PKU and albinism are autosomal.",
     "option_words": [
      6,
      6,
      5,
      6
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Barr body",
     "stem": "A Barr body in a female cell is which of the following?",
     "options": [
      "A condensed, inactivated Y chromosome",
      "A duplicated, active X chromosome",
      "A condensed, inactivated X chromosome",
      "A duplicated, active autosome pair"
     ],
     "answer": "C",
     "why": "One X is shut down in each female cell and condenses into a Barr body, which balances X gene dosage with males.",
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
     "unit": "X inactivation",
     "stem": "A female heterozygous for an X-linked gene is best described as which of the following?",
     "options": [
      "A homozygote, because both X chromosomes stay active",
      "A hemizygote, because one X chromosome is missing",
      "A blend, because both alleles act in every single cell",
      "A mosaic, because different cells express different alleles"
     ],
     "answer": "D",
     "why": "Inactivation is random per cell, so patches of tissue express one allele and other patches express the other allele.",
     "option_words": [
      8,
      8,
      10,
      8
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Tortoiseshell",
     "stem": "Why does a tortoiseshell cat show patches of orange and black fur?",
     "options": [
      "Random X inactivation leaves different alleles active in patches",
      "Both alleles are expressed together in every single hair",
      "The cat carries an extra chromosome producing both colors",
      "The cat is a mosaic of two separate embryos that fused"
     ],
     "answer": "A",
     "why": "The coat alleles are on the X, so each patch of skin reflects whichever X stayed active in the cells that formed it.",
     "option_words": [
      9,
      9,
      9,
      11
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Linked genes",
     "stem": "Linked genes are best described as which of the following?",
     "options": [
      "Genes on different chromosomes that assort freely",
      "Genes close together on the same chromosome",
      "Genes at the same locus on homologous chromosomes",
      "Genes on the sex chromosomes that pair in meiosis"
     ],
     "answer": "B",
     "why": "Physical proximity on one chromosome makes linked genes travel together, which is why they depart from independent assortment.",
     "option_words": [
      7,
      7,
      8,
      9
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Morgan's testcross",
     "stem": "Morgan's testcross gave 965, 944, 206 and 185. What did the two large classes show?",
     "options": [
      "Recombinant combinations were inherited together far more often",
      "All four combinations appeared in equal expected numbers",
      "Parental combinations were inherited together far more often",
      "The genes were on different chromosomes and assorted freely"
     ],
     "answer": "C",
     "why": "The two large classes are the parental types, and the excess of parental types is the signature of linkage.",
     "option_words": [
      8,
      8,
      8,
      9
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Recombination frequency",
     "stem": "How is recombination frequency calculated?",
     "options": [
      "Recombinants divided by parentals, then times 100",
      "Parentals divided by total offspring, then times 100",
      "Total offspring divided by recombinants, then times 100",
      "Recombinants divided by total offspring, then times 100"
     ],
     "answer": "D",
     "why": "It is the proportion of offspring with new allele combinations, so 206 out of 1,195 gives about 17 percent.",
     "option_words": [
      7,
      8,
      8,
      8
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Fifty percent",
     "stem": "A recombination frequency of 50 percent between two genes means which of the following?",
     "options": [
      "The genes behave as if they were on different chromosomes",
      "The genes are extremely close on the same chromosome",
      "The genes are alleles at one locus on one chromosome",
      "The genes cannot recombine at all during any meiosis"
     ],
     "answer": "A",
     "why": "Fifty percent is the independent-assortment ceiling, so at that value linkage is genetically invisible.",
     "option_words": [
      10,
      9,
      10,
      9
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "Map unit",
     "stem": "One map unit in a linkage map corresponds to which value?",
     "options": [
      "Ten percent recombination frequency between two loci",
      "One percent recombination frequency between two loci",
      "One percent of the chromosome's total physical length",
      "One crossover event in every single meiosis that occurs"
     ],
     "answer": "B",
     "why": "Map units are defined from recombination data, so 1 cM equals a 1 percent recombinant frequency.",
     "option_words": [
      7,
      7,
      8,
      9
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Gene order",
     "stem": "Recombination frequencies are A-B 12 percent, B-C 5 percent and A-C 17 percent. What is the order?",
     "options": [
      "A then C then B, with C in the middle of the map",
      "B then A then C, with A in the middle of the map",
      "A then B then C, with B in the middle of the map",
      "C then A then B, with A in the middle of the map"
     ],
     "answer": "C",
     "why": "The two shortest distances are the adjacent pairs, so B sits between A and C and 12 plus 5 matches the 17 observed.",
     "option_words": [
      13,
      13,
      13,
      13
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Far apart genes",
     "stem": "Two genes far apart on the same chromosome show about 50 percent recombination. Why?",
     "options": [
      "No crossovers can occur between genes that are far apart",
      "The genes must actually sit on two different chromosomes",
      "The chromosome is too short for the spindle to attach",
      "Multiple crossovers between them cancel out the parental excess"
     ],
     "answer": "D",
     "why": "Double crossovers restore parental combinations, so the observed recombinant frequency saturates near 50 percent.",
     "option_words": [
      10,
      9,
      10,
      9
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Crossing over",
     "stem": "How does crossing over create recombinant chromosomes?",
     "options": [
      "It exchanges corresponding segments between two non-sister chromatids",
      "It duplicates a segment within a single chromatid",
      "It deletes a segment from each of two homologs",
      "It separates sister chromatids before the first division"
     ],
     "answer": "A",
     "why": "Crossing over is a reciprocal swap at a chiasma, which puts alleles from one homolog onto the other.",
     "option_words": [
      8,
      8,
      9,
      8
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Parental types",
     "stem": "In a testcross, parental types are which offspring?",
     "options": [
      "Offspring whose phenotype combination is entirely new",
      "Offspring whose phenotype combination matches a parent",
      "Offspring produced by crossing over during meiosis",
      "Offspring that carry two copies of one chromosome"
     ],
     "answer": "B",
     "why": "Parental types keep the original allele combinations; the new combinations are the recombinants produced by crossing over.",
     "option_words": [
      7,
      7,
      7,
      8
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Linkage map",
     "stem": "A linkage map is best described as which of the following?",
     "options": [
      "A photograph of stained chromosomes arranged by size",
      "A list of phenotypes observed in a family pedigree",
      "An ordered list of loci based on recombination frequencies",
      "A count of the genes present on each chromosome"
     ],
     "answer": "C",
     "why": "Linkage maps give relative order and distance from crossover data, not the physical position in base pairs.",
     "option_words": [
      8,
      9,
      9,
      9
     ]
    },
    {
     "n": 24,
     "course": "AP Biology",
     "unit": "Sturtevant",
     "stem": "What did Sturtevant contribute to genetics?",
     "options": [
      "He discovered that genes sit on chromosomes using fruit flies",
      "He established that DNA is the hereditary material",
      "He showed that alleles separate during gamete formation",
      "He built the first genetic map using recombination frequencies"
     ],
     "answer": "D",
     "why": "Sturtevant turned Morgan's linkage data into ordered maps, reasoning that distance predicts crossover frequency.",
     "option_words": [
      10,
      8,
      8,
      9
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "Linkage groups",
     "stem": "Drosophila genes fell into four linkage groups, matching its four chromosomes. Why was this important?",
     "options": [
      "It independently supported genes being located on chromosomes",
      "It showed genes could not be located on chromosomes",
      "It proved that all four chromosomes carry identical genes",
      "It showed that recombination occurs only between homologs"
     ],
     "answer": "A",
     "why": "A one-to-one match between linkage groups and chromosomes is exactly what the chromosome theory predicts.",
     "option_words": [
      8,
      9,
      9,
      8
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "X-linked dominant",
     "stem": "An affected father has an X-linked dominant trait. Which children are affected?",
     "options": [
      "All sons but no daughters, because sons receive his X",
      "All daughters but no sons, because sons receive his Y",
      "Half the daughters and half the sons, at random",
      "Neither daughters nor sons, because the allele is recessive"
     ],
     "answer": "B",
     "why": "An X-linked dominant allele on his only X goes to every daughter, while sons receive the unaffected Y.",
     "option_words": [
      10,
      10,
      9,
      9
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Carrier mother",
     "stem": "A carrier mother and an unaffected father have sons. What fraction of sons are affected by an X-linked recessive trait?",
     "options": [
      "One quarter, because half the sons inherit the recessive X",
      "All sons, because the mother carries the allele",
      "One half, because half the sons inherit the recessive X",
      "No sons, because the father is unaffected by the trait"
     ],
     "answer": "C",
     "why": "Each son takes one of the mother's two X chromosomes, so half receive the allele and show the trait.",
     "option_words": [
      10,
      8,
      10,
      10
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Color blindness cross",
     "stem": "A color-blind man marries a homozygous normal-vision woman. What do their children show?",
     "options": [
      "All sons are affected and all daughters are carriers",
      "Half the sons are affected and half the daughters are carriers",
      "All children are affected because the father is affected",
      "No affected children, but every daughter is a carrier"
     ],
     "answer": "D",
     "why": "Sons get his Y and a normal X from mother, while daughters get his affected X and a normal X from mother.",
     "option_words": [
      9,
      11,
      9,
      9
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Y-linked traits",
     "stem": "Why are Y-linked traits seen only in males?",
     "options": [
      "Only males carry a Y chromosome to pass along",
      "Only males express genes located on the X chromosome",
      "The Y chromosome is inactivated in every female cell",
      "The Y carries no genes that affect any phenotype"
     ],
     "answer": "A",
     "why": "The Y passes from father to son, so a Y-linked allele never enters a female lineage.",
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
     "unit": "Assortment vs linkage",
     "stem": "Which statement contrasts independent assortment with linkage correctly?",
     "options": [
      "Unlinked genes recombine below 50 percent; linked genes at it",
      "Unlinked genes recombine at 50 percent; linked genes below it",
      "Both unlinked and linked genes recombine at 50 percent",
      "Neither unlinked nor linked genes ever recombine at all"
     ],
     "answer": "B",
     "why": "Independent assortment gives the 50 percent ceiling, and linkage pulls the observed value below that ceiling.",
     "option_words": [
      10,
      10,
      9,
      9
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Double crossovers",
     "stem": "Why can recombination frequency underestimate the true distance between distant genes?",
     "options": [
      "Odd numbers of crossovers restore the parental combination",
      "Crossing over cannot occur between distant loci at all",
      "Even numbers of crossovers restore the parental combination",
      "Distant genes are protected from crossing over by the centromere"
     ],
     "answer": "C",
     "why": "A double crossover puts the original alleles back together, so those offspring look parental and go uncounted as recombinants.",
     "option_words": [
      8,
      9,
      8,
      10
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Recombination ceiling",
     "stem": "Why can the observed recombination frequency between two linked genes never exceed 50 percent?",
     "options": [
      "At that point all the gametes are recombinant, the random maximum",
      "At that point no gametes are recombinant, the random minimum",
      "At that point the genes are physically joined at one centromere",
      "At that point half the gametes are recombinant, the random maximum"
     ],
     "answer": "D",
     "why": "Fifty percent is what independent assortment produces, so a value above it would be indistinguishable from no linkage.",
     "option_words": [
      11,
      10,
      11,
      11
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Drosophila chromosomes",
     "stem": "How many chromosome pairs does Drosophila melanogaster have?",
     "options": [
      "Four pairs, which is why four linkage groups appear",
      "Two pairs, which is why four linkage groups appear",
      "Eight pairs, which is why four linkage groups appear",
      "Twenty-three pairs, matching the human chromosome count"
     ],
     "answer": "A",
     "why": "The fly has four pairs, so Morgan and Sturtevant expected four linkage groups and found exactly that.",
     "option_words": [
      9,
      9,
      9,
      7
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
   "generated": "2026-12-07",
   "questions": [
    {
     "n": 1,
     "course": "AP Biology",
     "unit": "Pedigree symbols",
     "stem": "In a pedigree, a shaded square represents which individual?",
     "options": [
      "An affected male in the family being traced",
      "An affected female in the family being traced",
      "An unaffected male in the family being traced",
      "An unaffected female in the family being traced"
     ],
     "answer": "A",
     "why": "Squares are males and shading marks the trait, so a shaded square is an affected male.",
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
     "unit": "Pedigree reasoning",
     "stem": "Unaffected parents have an affected child. What must be true?",
     "options": [
      "The trait is dominant and both parents are carriers",
      "The trait is recessive and both parents are carriers",
      "The trait is dominant and one parent is affected",
      "The trait is X-linked dominant in the mother"
     ],
     "answer": "B",
     "why": "A dominant trait cannot skip a generation, so an affected child of unaffected parents requires two hidden recessive alleles.",
     "option_words": [
      9,
      9,
      9,
      8
     ]
    },
    {
     "n": 3,
     "course": "AP Biology",
     "unit": "Pedigree reasoning",
     "stem": "Every affected person in a pedigree has an affected parent. Which pattern fits best?",
     "options": [
      "A recessive trait, because it appears in every generation",
      "An X-linked recessive trait carried by unaffected mothers",
      "A dominant trait, because it appears in every generation",
      "A polygenic trait controlled by many separate genes"
     ],
     "answer": "C",
     "why": "Vertical transmission through every generation is the signature of a dominant allele, since it never skips.",
     "option_words": [
      9,
      8,
      9,
      8
     ]
    },
    {
     "n": 4,
     "course": "AP Biology",
     "unit": "X-linked dominant",
     "stem": "An affected father has only affected daughters and no affected sons. Which pattern fits?",
     "options": [
      "X-linked recessive, because he gives his X to daughters only",
      "Autosomal dominant, because he gives his X to daughters only",
      "Autosomal recessive, because he gives his X to daughters only",
      "X-linked dominant, because he gives his X to daughters only"
     ],
     "answer": "D",
     "why": "A dominant allele on his single X reaches every daughter and no son, which is a distinctive X-linked dominant signature.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 5,
     "course": "AP Biology",
     "unit": "X-linked recessive",
     "stem": "In a pedigree, only males are affected and no affected male has an affected son. Which pattern fits?",
     "options": [
      "X-linked recessive, with carrier mothers transmitting the allele",
      "X-linked dominant, with carrier mothers transmitting the allele",
      "Autosomal dominant, with carrier mothers transmitting the allele",
      "Autosomal recessive, with carrier fathers transmitting the allele"
     ],
     "answer": "A",
     "why": "Males pass Y to sons, so an X-linked allele never travels father to son; it arrives through carrier mothers.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 6,
     "course": "AP Biology",
     "unit": "Allele source",
     "stem": "An affected son inherits an X-linked recessive allele from which parent?",
     "options": [
      "His father, because his X chromosome comes from him",
      "His mother, because his X chromosome comes from her",
      "Either parent, because both contribute an X chromosome",
      "Neither parent, because the allele arose by new mutation"
     ],
     "answer": "B",
     "why": "A son receives Y from his father and X from his mother, so an X-linked allele always traces to the maternal line.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 7,
     "course": "AP Biology",
     "unit": "Carrier notation",
     "stem": "How is a carrier female usually marked in a pedigree?",
     "options": [
      "A fully shaded circle, showing two recessive alleles",
      "A half-shaded square, showing one recessive allele",
      "A half-shaded circle, showing one recessive allele",
      "An open circle showing no recessive allele"
     ],
     "answer": "C",
     "why": "A half-filled symbol records a known heterozygote, which keeps the genotype information visible without calling her affected.",
     "option_words": [
      8,
      7,
      7,
      7
     ]
    },
    {
     "n": 8,
     "course": "AP Biology",
     "unit": "Carrier probability",
     "stem": "Two carriers of a recessive disorder have a child. What is the chance the child is affected?",
     "options": [
      "One half, because only the homozygous recessive class shows it",
      "Three quarters, because only the homozygous recessive class shows it",
      "Zero, because both parents are phenotypically normal themselves",
      "One quarter, because only the homozygous recessive class shows it"
     ],
     "answer": "D",
     "why": "Aa x Aa gives 1/4 aa, and only that class has no dominant allele to prevent the disorder.",
     "option_words": [
      10,
      10,
      8,
      10
     ]
    },
    {
     "n": 9,
     "course": "AP Biology",
     "unit": "Pedigree probability",
     "stem": "Two carriers plan two children. What is the chance both are affected?",
     "options": [
      "One sixteenth, because the two conceptions are independent",
      "One eighth, because the two conceptions are independent",
      "One quarter, because the two conceptions are independent",
      "One half, because the two conceptions are independent"
     ],
     "answer": "A",
     "why": "Each child has a 1/4 chance and one child's genotype does not affect the other, so the joint chance is 1/16.",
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
     "unit": "Pedigree probability",
     "stem": "If two carriers have two children, what is the probability neither is affected?",
     "options": [
      "Seven sixteenths, from three quarters times three quarters",
      "Nine sixteenths, from three quarters times three quarters",
      "Three quarters, from three quarters times three quarters",
      "One sixteenth, from three quarters times three quarters"
     ],
     "answer": "B",
     "why": "P(no affected child) is (3/4)^2 = 9/16, so at least one affected is the complement, 7/16.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 11,
     "course": "AP Biology",
     "unit": "Nondisjunction",
     "stem": "Which phrase defines nondisjunction?",
     "options": [
      "Failure of chromosomes to replicate before meiosis begins",
      "Failure of the nuclear envelope to break down in prophase",
      "Failure of chromosomes or chromatids to separate in meiosis",
      "Failure of crossing over to occur between the homologs"
     ],
     "answer": "C",
     "why": "The separation step fails, so one gamete receives an extra chromosome and another receives one too few.",
     "option_words": [
      8,
      10,
      9,
      9
     ]
    },
    {
     "n": 12,
     "course": "AP Biology",
     "unit": "Anaphase I nondisjunction",
     "stem": "Nondisjunction occurs in anaphase I. What gametes result from that meiosis?",
     "options": [
      "Four gametes each carrying one extra chromosome copy",
      "Four gametes each carrying one missing chromosome copy",
      "Two normal gametes and two gametes with extra chromosomes",
      "Two gametes with an extra, two with one missing"
     ],
     "answer": "D",
     "why": "Homologs fail to separate, so both go to one pole; after meiosis II the four products split two n+1 and two n-1.",
     "option_words": [
      8,
      8,
      9,
      9
     ]
    },
    {
     "n": 13,
     "course": "AP Biology",
     "unit": "Aneuploidy terms",
     "stem": "A zygote with three copies of one chromosome is called which of the following?",
     "options": [
      "Trisomic, written 2n + 1 for that chromosome",
      "Monosomic, written 2n + 1 for that chromosome",
      "Triploid, written 2n + 1 for that chromosome",
      "Tetraploid, written 2n + 1 for that chromosome"
     ],
     "answer": "A",
     "why": "Trisomy is one extra copy of a single chromosome; triploidy would mean three complete sets rather than one extra copy.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 14,
     "course": "AP Biology",
     "unit": "Down syndrome",
     "stem": "Down syndrome results from which chromosomal condition?",
     "options": [
      "Two copies of chromosome 21, giving 46 chromosomes",
      "Three copies of chromosome 21, giving 47 chromosomes",
      "One copy of chromosome 21, giving 45 chromosomes",
      "Three complete sets of chromosomes, giving 69 chromosomes"
     ],
     "answer": "B",
     "why": "Trisomy 21 is an aneuploidy, not a polyploidy: one extra chromosome rather than an extra full set.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 15,
     "course": "AP Biology",
     "unit": "Maternal age",
     "stem": "The frequency of Down syndrome rises with maternal age. How is this best described?",
     "options": [
      "A proven direct effect of maternal age on chromosome 21",
      "A correlation caused entirely by paternal age instead",
      "A correlation whose underlying mechanism is not fully explained",
      "A claim that has been disproven by modern screening data"
     ],
     "answer": "C",
     "why": "The association is solid and well documented, but the course treats the reason as not fully established.",
     "option_words": [
      10,
      8,
      9,
      10
     ]
    },
    {
     "n": 16,
     "course": "AP Biology",
     "unit": "Klinefelter",
     "stem": "Klinefelter syndrome corresponds to which karyotype?",
     "options": [
      "X0, a missing sex chromosome in a female",
      "XXX, an extra X chromosome in a female",
      "XYY, an extra Y chromosome in a male",
      "XXY, an extra X chromosome in a male"
     ],
     "answer": "D",
     "why": "An extra X in a male is Klinefelter; the course notes it has no well-defined syndrome and occurs in about 1 in 1,000 males.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 17,
     "course": "AP Biology",
     "unit": "Turner",
     "stem": "Turner syndrome corresponds to which karyotype, and what is notable about it?",
     "options": [
      "X0, the only monosomy that survives to birth in humans",
      "XXY, the only monosomy that survives to birth in humans",
      "XXX, the only trisomy that survives to birth in humans",
      "XYY, the only trisomy that survives to birth in humans"
     ],
     "answer": "A",
     "why": "Missing a whole chromosome is almost always lethal, so X0 is the single viable human monosomy and these women are sterile.",
     "option_words": [
      10,
      10,
      10,
      10
     ]
    },
    {
     "n": 18,
     "course": "AP Biology",
     "unit": "XXX",
     "stem": "A female with three X chromosomes usually shows which phenotype?",
     "options": [
      "Severe physical abnormalities and sterility in every single case",
      "No unusual physical features, with some learning difficulty risk",
      "Male external genitalia because of the extra X chromosome",
      "A complete absence of all secondary sexual characteristics"
     ],
     "answer": "B",
     "why": "Triple X is mild: stature and appearance are typically normal, and the main documented risk is learning difficulty.",
     "option_words": [
      9,
      9,
      9,
      8
     ]
    },
    {
     "n": 19,
     "course": "AP Biology",
     "unit": "Polyploidy",
     "stem": "An organism with three complete chromosome sets is described as which of the following?",
     "options": [
      "Trisomic, a polyploid that is common in plants",
      "Monosomic, a polyploid that is common in plants",
      "Triploid, a polyploid that is common in plants",
      "Haploid, a polyploid that is common in plants"
     ],
     "answer": "C",
     "why": "Polyploidy means extra whole sets, 3n or 4n, and plants tolerate it far better than animals do.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 20,
     "course": "AP Biology",
     "unit": "Deletion",
     "stem": "A chromosome loses a fragment entirely. What is this alteration called?",
     "options": [
      "A duplication, which removes a segment of the chromosome",
      "An inversion, which removes a segment of the chromosome",
      "A translocation, which removes a segment of the chromosome",
      "A deletion, which removes a segment of the chromosome"
     ],
     "answer": "D",
     "why": "Deletion is loss; duplication repeats, inversion flips, and translocation moves a segment to another chromosome.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 21,
     "course": "AP Biology",
     "unit": "Duplication",
     "stem": "A chromosome carries two copies of a segment it should carry once. What is this?",
     "options": [
      "A duplication, which repeats a segment of the chromosome",
      "A deletion, which repeats a segment of the chromosome",
      "An inversion, which repeats a segment of the chromosome",
      "A translocation, which repeats a segment of the chromosome"
     ],
     "answer": "A",
     "why": "Duplication creates extra copies, which can diverge over time and is one route to new gene functions.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 22,
     "course": "AP Biology",
     "unit": "Inversion",
     "stem": "A segment of a chromosome is flipped end to end. What is this?",
     "options": [
      "A translocation, which reverses a segment within one chromosome",
      "An inversion, which reverses a segment within one chromosome",
      "A deletion, which reverses a segment within one chromosome",
      "A duplication, which reverses a segment within one chromosome"
     ],
     "answer": "B",
     "why": "Inversion changes orientation without changing the amount of DNA and without moving material to another chromosome.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 23,
     "course": "AP Biology",
     "unit": "Translocation",
     "stem": "A segment moves from one chromosome to a nonhomologous partner. What is this?",
     "options": [
      "An inversion, which moves a segment between chromosomes",
      "A duplication, which moves a segment between chromosomes",
      "A translocation, which moves a segment between chromosomes",
      "A deletion, which moves a segment between chromosomes"
     ],
     "answer": "C",
     "why": "Translocation is the only one of the four that involves two different chromosomes exchanging material.",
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
     "unit": "Cri du chat",
     "stem": "Cri du chat syndrome is caused by which chromosomal change?",
     "options": [
      "A translocation between chromosomes 9 and 22",
      "An extra copy of chromosome 21",
      "A missing X chromosome in a female",
      "A deletion of part of chromosome 5"
     ],
     "answer": "D",
     "why": "The name comes from the catlike cry; the cause is a deleted segment of chromosome 5, and it is usually fatal in childhood.",
     "option_words": [
      7,
      6,
      7,
      7
     ]
    },
    {
     "n": 25,
     "course": "AP Biology",
     "unit": "CML",
     "stem": "Chronic myelogenous leukemia is associated with which chromosomal event?",
     "options": [
      "A reciprocal translocation between chromosomes 9 and 22",
      "A reciprocal translocation between chromosomes 5 and 21",
      "A deletion of part of chromosome 5 in marrow cells",
      "An extra copy of chromosome 22 in white blood cells"
     ],
     "answer": "A",
     "why": "The t(9;22) translocation creates the Philadelphia chromosome, and the fused gene drives the leukemia.",
     "option_words": [
      8,
      8,
      10,
      10
     ]
    },
    {
     "n": 26,
     "course": "AP Biology",
     "unit": "Zygote arithmetic",
     "stem": "A gamete with 24 chromosomes fuses with a normal gamete. What results?",
     "options": [
      "A monosomic zygote with 45 chromosomes",
      "A trisomic zygote with 47 chromosomes",
      "A triploid zygote with 69 chromosomes",
      "A normal zygote with 46 chromosomes"
     ],
     "answer": "B",
     "why": "24 plus 23 gives 47, which is one extra chromosome, so the zygote is trisomic for that chromosome.",
     "option_words": [
      6,
      6,
      6,
      6
     ]
    },
    {
     "n": 27,
     "course": "AP Biology",
     "unit": "Aneuploidy vs polyploidy",
     "stem": "Which statement correctly separates aneuploidy from polyploidy?",
     "options": [
      "Aneuploidy is extra sets; polyploidy is one extra chromosome",
      "Aneuploidy is always lethal; polyploidy is lethal in plants",
      "Aneuploidy is one extra chromosome; polyploidy is extra sets",
      "Aneuploidy arises from translocation; polyploidy arises from deletion"
     ],
     "answer": "C",
     "why": "Aneuploidy changes a single chromosome count, while polyploidy multiplies the entire set, as in 3n or 4n.",
     "option_words": [
      9,
      9,
      9,
      8
     ]
    },
    {
     "n": 28,
     "course": "AP Biology",
     "unit": "Polyploidy tolerance",
     "stem": "Why is polyploidy better tolerated in plants than in animals?",
     "options": [
      "Plants reject extra sets at fertilization; animals accept them",
      "Plants have no sex chromosomes to imbalance; animals do",
      "Plants lack cell cycles, so chromosome counts do not matter",
      "Plants can develop normally with extra sets; animals usually cannot"
     ],
     "answer": "D",
     "why": "Extra whole sets keep the ratios among genes intact, and plants tolerate that far better than animals with fixed body plans.",
     "option_words": [
      9,
      9,
      10,
      10
     ]
    },
    {
     "n": 29,
     "course": "AP Biology",
     "unit": "Pedigree probability",
     "stem": "A carrier mother and a normal father have a daughter. What is the chance she is a carrier?",
     "options": [
      "One half, because she inherits one maternal X chromosome",
      "One quarter, because she inherits one maternal X chromosome",
      "All daughters, because the mother carries the allele",
      "No daughters, because the father is unaffected by it"
     ],
     "answer": "A",
     "why": "A daughter takes one X from each parent, so the mother's carrier allele reaches half of her daughters.",
     "option_words": [
      9,
      9,
      8,
      9
     ]
    },
    {
     "n": 30,
     "course": "AP Biology",
     "unit": "Chromosomal vs single gene",
     "stem": "Which pair correctly separates a chromosomal disorder from a single-gene disorder?",
     "options": [
      "Down syndrome is single-gene; cystic fibrosis is chromosomal",
      "Down syndrome is chromosomal; cystic fibrosis is single-gene",
      "Both Down syndrome and cystic fibrosis are chromosomal",
      "Both Down syndrome and cystic fibrosis are single-gene"
     ],
     "answer": "B",
     "why": "Trisomy 21 changes chromosome number, while CF is one recessive allele at one locus on one chromosome.",
     "option_words": [
      8,
      8,
      8,
      8
     ]
    },
    {
     "n": 31,
     "course": "AP Biology",
     "unit": "Pedigree pattern",
     "stem": "An X-linked recessive trait appears in a family. Which transmission is impossible?",
     "options": [
      "An affected father passing the trait to his daughter",
      "A carrier mother passing the trait to her son",
      "An affected father passing the trait to his son",
      "A carrier mother passing the trait to her daughter"
     ],
     "answer": "C",
     "why": "A father gives his son a Y, so an X-linked allele cannot travel from father to son in any generation.",
     "option_words": [
      9,
      9,
      9,
      9
     ]
    },
    {
     "n": 32,
     "course": "AP Biology",
     "unit": "Meiosis II nondisjunction",
     "stem": "If sister chromatids fail to separate in anaphase II, what gametes result?",
     "options": [
      "Two gametes with extra chromosomes and two missing one",
      "Four gametes each carrying one extra chromosome copy",
      "Four gametes each with the normal chromosome number",
      "Two normal, one with an extra, one missing one"
     ],
     "answer": "D",
     "why": "Only the affected sister pair misbehaves, so two products are normal and the other two are n+1 and n-1.",
     "option_words": [
      9,
      8,
      8,
      9
     ]
    },
    {
     "n": 33,
     "course": "AP Biology",
     "unit": "Ratio diagnosis",
     "stem": "A dihybrid cross gives 9:3:4 instead of 9:3:3:1. What is the best explanation?",
     "options": [
      "Epistasis, with one locus masking the expression of the other",
      "Incomplete dominance, with one locus producing a blended phenotype",
      "Polygenic inheritance, with many loci adding to a single trait",
      "Linkage, with both loci sitting close on the same chromosome"
     ],
     "answer": "A",
     "why": "Two of the four classes collapse into one because the masking locus blocks pigment, which is the 9:3:4 epistatic signature.",
     "option_words": [
      10,
      9,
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
   "unit": "Pedigree symbols",
   "stem": "In a pedigree, a shaded square represents which individual?",
   "options": [
    "An affected male in the family being traced",
    "An affected female in the family being traced",
    "An unaffected male in the family being traced",
    "An unaffected female in the family being traced"
   ],
   "answer": "A",
   "why": "Squares are males and shading marks the trait, so a shaded square is an affected male.",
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
   "unit": "Pedigree reasoning",
   "stem": "Unaffected parents have an affected child. What must be true?",
   "options": [
    "The trait is dominant and both parents are carriers",
    "The trait is recessive and both parents are carriers",
    "The trait is dominant and one parent is affected",
    "The trait is X-linked dominant in the mother"
   ],
   "answer": "B",
   "why": "A dominant trait cannot skip a generation, so an affected child of unaffected parents requires two hidden recessive alleles.",
   "option_words": [
    9,
    9,
    9,
    8
   ]
  },
  {
   "n": 3,
   "course": "AP Biology",
   "unit": "Pedigree reasoning",
   "stem": "Every affected person in a pedigree has an affected parent. Which pattern fits best?",
   "options": [
    "A recessive trait, because it appears in every generation",
    "An X-linked recessive trait carried by unaffected mothers",
    "A dominant trait, because it appears in every generation",
    "A polygenic trait controlled by many separate genes"
   ],
   "answer": "C",
   "why": "Vertical transmission through every generation is the signature of a dominant allele, since it never skips.",
   "option_words": [
    9,
    8,
    9,
    8
   ]
  },
  {
   "n": 4,
   "course": "AP Biology",
   "unit": "X-linked dominant",
   "stem": "An affected father has only affected daughters and no affected sons. Which pattern fits?",
   "options": [
    "X-linked recessive, because he gives his X to daughters only",
    "Autosomal dominant, because he gives his X to daughters only",
    "Autosomal recessive, because he gives his X to daughters only",
    "X-linked dominant, because he gives his X to daughters only"
   ],
   "answer": "D",
   "why": "A dominant allele on his single X reaches every daughter and no son, which is a distinctive X-linked dominant signature.",
   "option_words": [
    10,
    10,
    10,
    10
   ]
  },
  {
   "n": 5,
   "course": "AP Biology",
   "unit": "X-linked recessive",
   "stem": "In a pedigree, only males are affected and no affected male has an affected son. Which pattern fits?",
   "options": [
    "X-linked recessive, with carrier mothers transmitting the allele",
    "X-linked dominant, with carrier mothers transmitting the allele",
    "Autosomal dominant, with carrier mothers transmitting the allele",
    "Autosomal recessive, with carrier fathers transmitting the allele"
   ],
   "answer": "A",
   "why": "Males pass Y to sons, so an X-linked allele never travels father to son; it arrives through carrier mothers.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 6,
   "course": "AP Biology",
   "unit": "Allele source",
   "stem": "An affected son inherits an X-linked recessive allele from which parent?",
   "options": [
    "His father, because his X chromosome comes from him",
    "His mother, because his X chromosome comes from her",
    "Either parent, because both contribute an X chromosome",
    "Neither parent, because the allele arose by new mutation"
   ],
   "answer": "B",
   "why": "A son receives Y from his father and X from his mother, so an X-linked allele always traces to the maternal line.",
   "option_words": [
    9,
    9,
    8,
    9
   ]
  },
  {
   "n": 7,
   "course": "AP Biology",
   "unit": "Carrier notation",
   "stem": "How is a carrier female usually marked in a pedigree?",
   "options": [
    "A fully shaded circle, showing two recessive alleles",
    "A half-shaded square, showing one recessive allele",
    "A half-shaded circle, showing one recessive allele",
    "An open circle showing no recessive allele"
   ],
   "answer": "C",
   "why": "A half-filled symbol records a known heterozygote, which keeps the genotype information visible without calling her affected.",
   "option_words": [
    8,
    7,
    7,
    7
   ]
  },
  {
   "n": 8,
   "course": "AP Biology",
   "unit": "Carrier probability",
   "stem": "Two carriers of a recessive disorder have a child. What is the chance the child is affected?",
   "options": [
    "One half, because only the homozygous recessive class shows it",
    "Three quarters, because only the homozygous recessive class shows it",
    "Zero, because both parents are phenotypically normal themselves",
    "One quarter, because only the homozygous recessive class shows it"
   ],
   "answer": "D",
   "why": "Aa x Aa gives 1/4 aa, and only that class has no dominant allele to prevent the disorder.",
   "option_words": [
    10,
    10,
    8,
    10
   ]
  },
  {
   "n": 9,
   "course": "AP Biology",
   "unit": "Pedigree probability",
   "stem": "Two carriers plan two children. What is the chance both are affected?",
   "options": [
    "One sixteenth, because the two conceptions are independent",
    "One eighth, because the two conceptions are independent",
    "One quarter, because the two conceptions are independent",
    "One half, because the two conceptions are independent"
   ],
   "answer": "A",
   "why": "Each child has a 1/4 chance and one child's genotype does not affect the other, so the joint chance is 1/16.",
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
   "unit": "Pedigree probability",
   "stem": "If two carriers have two children, what is the probability neither is affected?",
   "options": [
    "Seven sixteenths, from three quarters times three quarters",
    "Nine sixteenths, from three quarters times three quarters",
    "Three quarters, from three quarters times three quarters",
    "One sixteenth, from three quarters times three quarters"
   ],
   "answer": "B",
   "why": "P(no affected child) is (3/4)^2 = 9/16, so at least one affected is the complement, 7/16.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 11,
   "course": "AP Biology",
   "unit": "Nondisjunction",
   "stem": "Which phrase defines nondisjunction?",
   "options": [
    "Failure of chromosomes to replicate before meiosis begins",
    "Failure of the nuclear envelope to break down in prophase",
    "Failure of chromosomes or chromatids to separate in meiosis",
    "Failure of crossing over to occur between the homologs"
   ],
   "answer": "C",
   "why": "The separation step fails, so one gamete receives an extra chromosome and another receives one too few.",
   "option_words": [
    8,
    10,
    9,
    9
   ]
  },
  {
   "n": 12,
   "course": "AP Biology",
   "unit": "Anaphase I nondisjunction",
   "stem": "Nondisjunction occurs in anaphase I. What gametes result from that meiosis?",
   "options": [
    "Four gametes each carrying one extra chromosome copy",
    "Four gametes each carrying one missing chromosome copy",
    "Two normal gametes and two gametes with extra chromosomes",
    "Two gametes with an extra, two with one missing"
   ],
   "answer": "D",
   "why": "Homologs fail to separate, so both go to one pole; after meiosis II the four products split two n+1 and two n-1.",
   "option_words": [
    8,
    8,
    9,
    9
   ]
  },
  {
   "n": 13,
   "course": "AP Biology",
   "unit": "Aneuploidy terms",
   "stem": "A zygote with three copies of one chromosome is called which of the following?",
   "options": [
    "Trisomic, written 2n + 1 for that chromosome",
    "Monosomic, written 2n + 1 for that chromosome",
    "Triploid, written 2n + 1 for that chromosome",
    "Tetraploid, written 2n + 1 for that chromosome"
   ],
   "answer": "A",
   "why": "Trisomy is one extra copy of a single chromosome; triploidy would mean three complete sets rather than one extra copy.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 14,
   "course": "AP Biology",
   "unit": "Down syndrome",
   "stem": "Down syndrome results from which chromosomal condition?",
   "options": [
    "Two copies of chromosome 21, giving 46 chromosomes",
    "Three copies of chromosome 21, giving 47 chromosomes",
    "One copy of chromosome 21, giving 45 chromosomes",
    "Three complete sets of chromosomes, giving 69 chromosomes"
   ],
   "answer": "B",
   "why": "Trisomy 21 is an aneuploidy, not a polyploidy: one extra chromosome rather than an extra full set.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 15,
   "course": "AP Biology",
   "unit": "Maternal age",
   "stem": "The frequency of Down syndrome rises with maternal age. How is this best described?",
   "options": [
    "A proven direct effect of maternal age on chromosome 21",
    "A correlation caused entirely by paternal age instead",
    "A correlation whose underlying mechanism is not fully explained",
    "A claim that has been disproven by modern screening data"
   ],
   "answer": "C",
   "why": "The association is solid and well documented, but the course treats the reason as not fully established.",
   "option_words": [
    10,
    8,
    9,
    10
   ]
  },
  {
   "n": 16,
   "course": "AP Biology",
   "unit": "Klinefelter",
   "stem": "Klinefelter syndrome corresponds to which karyotype?",
   "options": [
    "X0, a missing sex chromosome in a female",
    "XXX, an extra X chromosome in a female",
    "XYY, an extra Y chromosome in a male",
    "XXY, an extra X chromosome in a male"
   ],
   "answer": "D",
   "why": "An extra X in a male is Klinefelter; the course notes it has no well-defined syndrome and occurs in about 1 in 1,000 males.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 17,
   "course": "AP Biology",
   "unit": "Turner",
   "stem": "Turner syndrome corresponds to which karyotype, and what is notable about it?",
   "options": [
    "X0, the only monosomy that survives to birth in humans",
    "XXY, the only monosomy that survives to birth in humans",
    "XXX, the only trisomy that survives to birth in humans",
    "XYY, the only trisomy that survives to birth in humans"
   ],
   "answer": "A",
   "why": "Missing a whole chromosome is almost always lethal, so X0 is the single viable human monosomy and these women are sterile.",
   "option_words": [
    10,
    10,
    10,
    10
   ]
  },
  {
   "n": 18,
   "course": "AP Biology",
   "unit": "XXX",
   "stem": "A female with three X chromosomes usually shows which phenotype?",
   "options": [
    "Severe physical abnormalities and sterility in every single case",
    "No unusual physical features, with some learning difficulty risk",
    "Male external genitalia because of the extra X chromosome",
    "A complete absence of all secondary sexual characteristics"
   ],
   "answer": "B",
   "why": "Triple X is mild: stature and appearance are typically normal, and the main documented risk is learning difficulty.",
   "option_words": [
    9,
    9,
    9,
    8
   ]
  },
  {
   "n": 19,
   "course": "AP Biology",
   "unit": "Polyploidy",
   "stem": "An organism with three complete chromosome sets is described as which of the following?",
   "options": [
    "Trisomic, a polyploid that is common in plants",
    "Monosomic, a polyploid that is common in plants",
    "Triploid, a polyploid that is common in plants",
    "Haploid, a polyploid that is common in plants"
   ],
   "answer": "C",
   "why": "Polyploidy means extra whole sets, 3n or 4n, and plants tolerate it far better than animals do.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 20,
   "course": "AP Biology",
   "unit": "Deletion",
   "stem": "A chromosome loses a fragment entirely. What is this alteration called?",
   "options": [
    "A duplication, which removes a segment of the chromosome",
    "An inversion, which removes a segment of the chromosome",
    "A translocation, which removes a segment of the chromosome",
    "A deletion, which removes a segment of the chromosome"
   ],
   "answer": "D",
   "why": "Deletion is loss; duplication repeats, inversion flips, and translocation moves a segment to another chromosome.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 21,
   "course": "AP Biology",
   "unit": "Duplication",
   "stem": "A chromosome carries two copies of a segment it should carry once. What is this?",
   "options": [
    "A duplication, which repeats a segment of the chromosome",
    "A deletion, which repeats a segment of the chromosome",
    "An inversion, which repeats a segment of the chromosome",
    "A translocation, which repeats a segment of the chromosome"
   ],
   "answer": "A",
   "why": "Duplication creates extra copies, which can diverge over time and is one route to new gene functions.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 22,
   "course": "AP Biology",
   "unit": "Inversion",
   "stem": "A segment of a chromosome is flipped end to end. What is this?",
   "options": [
    "A translocation, which reverses a segment within one chromosome",
    "An inversion, which reverses a segment within one chromosome",
    "A deletion, which reverses a segment within one chromosome",
    "A duplication, which reverses a segment within one chromosome"
   ],
   "answer": "B",
   "why": "Inversion changes orientation without changing the amount of DNA and without moving material to another chromosome.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 23,
   "course": "AP Biology",
   "unit": "Translocation",
   "stem": "A segment moves from one chromosome to a nonhomologous partner. What is this?",
   "options": [
    "An inversion, which moves a segment between chromosomes",
    "A duplication, which moves a segment between chromosomes",
    "A translocation, which moves a segment between chromosomes",
    "A deletion, which moves a segment between chromosomes"
   ],
   "answer": "C",
   "why": "Translocation is the only one of the four that involves two different chromosomes exchanging material.",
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
   "unit": "Cri du chat",
   "stem": "Cri du chat syndrome is caused by which chromosomal change?",
   "options": [
    "A translocation between chromosomes 9 and 22",
    "An extra copy of chromosome 21",
    "A missing X chromosome in a female",
    "A deletion of part of chromosome 5"
   ],
   "answer": "D",
   "why": "The name comes from the catlike cry; the cause is a deleted segment of chromosome 5, and it is usually fatal in childhood.",
   "option_words": [
    7,
    6,
    7,
    7
   ]
  },
  {
   "n": 25,
   "course": "AP Biology",
   "unit": "CML",
   "stem": "Chronic myelogenous leukemia is associated with which chromosomal event?",
   "options": [
    "A reciprocal translocation between chromosomes 9 and 22",
    "A reciprocal translocation between chromosomes 5 and 21",
    "A deletion of part of chromosome 5 in marrow cells",
    "An extra copy of chromosome 22 in white blood cells"
   ],
   "answer": "A",
   "why": "The t(9;22) translocation creates the Philadelphia chromosome, and the fused gene drives the leukemia.",
   "option_words": [
    8,
    8,
    10,
    10
   ]
  },
  {
   "n": 26,
   "course": "AP Biology",
   "unit": "Zygote arithmetic",
   "stem": "A gamete with 24 chromosomes fuses with a normal gamete. What results?",
   "options": [
    "A monosomic zygote with 45 chromosomes",
    "A trisomic zygote with 47 chromosomes",
    "A triploid zygote with 69 chromosomes",
    "A normal zygote with 46 chromosomes"
   ],
   "answer": "B",
   "why": "24 plus 23 gives 47, which is one extra chromosome, so the zygote is trisomic for that chromosome.",
   "option_words": [
    6,
    6,
    6,
    6
   ]
  },
  {
   "n": 27,
   "course": "AP Biology",
   "unit": "Aneuploidy vs polyploidy",
   "stem": "Which statement correctly separates aneuploidy from polyploidy?",
   "options": [
    "Aneuploidy is extra sets; polyploidy is one extra chromosome",
    "Aneuploidy is always lethal; polyploidy is lethal in plants",
    "Aneuploidy is one extra chromosome; polyploidy is extra sets",
    "Aneuploidy arises from translocation; polyploidy arises from deletion"
   ],
   "answer": "C",
   "why": "Aneuploidy changes a single chromosome count, while polyploidy multiplies the entire set, as in 3n or 4n.",
   "option_words": [
    9,
    9,
    9,
    8
   ]
  },
  {
   "n": 28,
   "course": "AP Biology",
   "unit": "Polyploidy tolerance",
   "stem": "Why is polyploidy better tolerated in plants than in animals?",
   "options": [
    "Plants reject extra sets at fertilization; animals accept them",
    "Plants have no sex chromosomes to imbalance; animals do",
    "Plants lack cell cycles, so chromosome counts do not matter",
    "Plants can develop normally with extra sets; animals usually cannot"
   ],
   "answer": "D",
   "why": "Extra whole sets keep the ratios among genes intact, and plants tolerate that far better than animals with fixed body plans.",
   "option_words": [
    9,
    9,
    10,
    10
   ]
  },
  {
   "n": 29,
   "course": "AP Biology",
   "unit": "Pedigree probability",
   "stem": "A carrier mother and a normal father have a daughter. What is the chance she is a carrier?",
   "options": [
    "One half, because she inherits one maternal X chromosome",
    "One quarter, because she inherits one maternal X chromosome",
    "All daughters, because the mother carries the allele",
    "No daughters, because the father is unaffected by it"
   ],
   "answer": "A",
   "why": "A daughter takes one X from each parent, so the mother's carrier allele reaches half of her daughters.",
   "option_words": [
    9,
    9,
    8,
    9
   ]
  },
  {
   "n": 30,
   "course": "AP Biology",
   "unit": "Chromosomal vs single gene",
   "stem": "Which pair correctly separates a chromosomal disorder from a single-gene disorder?",
   "options": [
    "Down syndrome is single-gene; cystic fibrosis is chromosomal",
    "Down syndrome is chromosomal; cystic fibrosis is single-gene",
    "Both Down syndrome and cystic fibrosis are chromosomal",
    "Both Down syndrome and cystic fibrosis are single-gene"
   ],
   "answer": "B",
   "why": "Trisomy 21 changes chromosome number, while CF is one recessive allele at one locus on one chromosome.",
   "option_words": [
    8,
    8,
    8,
    8
   ]
  },
  {
   "n": 31,
   "course": "AP Biology",
   "unit": "Pedigree pattern",
   "stem": "An X-linked recessive trait appears in a family. Which transmission is impossible?",
   "options": [
    "An affected father passing the trait to his daughter",
    "A carrier mother passing the trait to her son",
    "An affected father passing the trait to his son",
    "A carrier mother passing the trait to her daughter"
   ],
   "answer": "C",
   "why": "A father gives his son a Y, so an X-linked allele cannot travel from father to son in any generation.",
   "option_words": [
    9,
    9,
    9,
    9
   ]
  },
  {
   "n": 32,
   "course": "AP Biology",
   "unit": "Meiosis II nondisjunction",
   "stem": "If sister chromatids fail to separate in anaphase II, what gametes result?",
   "options": [
    "Two gametes with extra chromosomes and two missing one",
    "Four gametes each carrying one extra chromosome copy",
    "Four gametes each with the normal chromosome number",
    "Two normal, one with an extra, one missing one"
   ],
   "answer": "D",
   "why": "Only the affected sister pair misbehaves, so two products are normal and the other two are n+1 and n-1.",
   "option_words": [
    9,
    8,
    8,
    9
   ]
  },
  {
   "n": 33,
   "course": "AP Biology",
   "unit": "Ratio diagnosis",
   "stem": "A dihybrid cross gives 9:3:4 instead of 9:3:3:1. What is the best explanation?",
   "options": [
    "Epistasis, with one locus masking the expression of the other",
    "Incomplete dominance, with one locus producing a blended phenotype",
    "Polygenic inheritance, with many loci adding to a single trait",
    "Linkage, with both loci sitting close on the same chromosome"
   ],
   "answer": "A",
   "why": "Two of the four classes collapse into one because the masking locus blocks pigment, which is the 9:3:4 epistatic signature.",
   "option_words": [
    10,
    9,
    10,
    10
   ]
  }
 ]
};
