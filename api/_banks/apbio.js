// Offline fallback for the AP Bio deck (Unit 6, Ch 16 start: DNA as genetic material).
// Live set: https://royceai.com/tutor/drill/apbio.json; this copy serves only if that fetch fails.
module.exports = {
 "id": "apbio",
 "title": "AP Biology — Unit 6 Gene Expression and Regulation",
 "generated": "2026-12-30",
 "source": "Teacher's Ch 16 deck slides 1-34 (Griffith, Avery, Hershey-Chase, Chargaff, Watson-Crick, Meselson-Stahl) plus Carter's own priority list 2026-12-16.",
 "courses": [
  "AP Biology"
 ],
 "sets": [
  {
   "set": 7,
   "generated": "2026-12-24",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "DNA replication",
     "stem": "In E. coli, a newly made Okazaki fragment still has its RNA primer at its 5' end, and a nick separates its 3' end from the adjacent DNA fragment. Which sequence correctly matures this lagging-strand segment?",
     "correct": "DNA polymerase I removes the RNA primer and fills the gap, then DNA ligase seals the nick.",
     "distractors": [
      "DNA ligase seals the nick first, then DNA polymerase I removes the RNA primer.",
      "DNA polymerase III removes the RNA primer, then DNA ligase fills the gap with DNA.",
      "Primase removes the RNA primer, then DNA polymerase III seals the nick."
     ],
     "why": "DNA polymerase I has 5'→3' exonuclease activity to remove the primer and polymerase activity to fill the gap; ligase then seals the remaining nick. Ligase cannot fill a nucleotide gap, and polymerase III does not remove primers.",
     "n": 1,
     "options": [
      "Primase removes the RNA primer, then DNA polymerase III seals the nick.",
      "DNA ligase seals the nick first, then DNA polymerase I removes the RNA primer.",
      "DNA polymerase I removes the RNA primer and fills the gap, then DNA ligase seals the nick.",
      "DNA polymerase III removes the RNA primer, then DNA ligase fills the gap with DNA."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Transcription initiation",
     "stem": "A deletion removes the TATA box upstream of a eukaryotic protein-coding gene, while the coding sequence and splice sites remain intact. Which event is most directly prevented?",
     "correct": "Assembly of the transcription initiation complex at the promoter.",
     "distractors": [
      "Removal of introns from the pre-mRNA by the spliceosome.",
      "Addition of a poly-A tail to the 3' end of the transcript.",
      "Recognition of the start codon by the small ribosomal subunit."
     ],
     "why": "The TATA box is a promoter element that binds general transcription factors, so deleting it blocks transcription initiation before splicing or translation can occur. Spliceosomes and polyadenylation act on an mRNA that must first be transcribed.",
     "n": 2,
     "options": [
      "Removal of introns from the pre-mRNA by the spliceosome.",
      "Assembly of the transcription initiation complex at the promoter.",
      "Addition of a poly-A tail to the 3' end of the transcript.",
      "Recognition of the start codon by the small ribosomal subunit."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "mRNA processing",
     "stem": "A mutation deletes the polyadenylation signal near the 3' end of a eukaryotic gene. The coding sequence and splice sites are normal. What is the most likely immediate consequence?",
     "correct": "Transcription continues past the normal end, and the mRNA lacks a poly-A tail, reducing its stability and export.",
     "distractors": [
      "The introns are not removed, so the mature transcript retains all introns.",
      "Translation begins at an internal AUG instead of the normal start codon.",
      "DNA polymerase stalls at the 3' end of the gene during replication."
     ],
     "why": "The poly-A signal directs cleavage and polyadenylation; without it, RNA polymerase II continues past the site and the transcript is unstable and poorly exported. Splice sites and the start codon are separate signals.",
     "n": 3,
     "options": [
      "DNA polymerase stalls at the 3' end of the gene during replication.",
      "Translation begins at an internal AUG instead of the normal start codon.",
      "Transcription continues past the normal end, and the mRNA lacks a poly-A tail, reducing its stability and export.",
      "The introns are not removed, so the mature transcript retains all introns."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Lethal alleles",
     "stem": "In mice, the yellow allele A^Y is dominant for coat color but recessive lethal: A^Y A^Y embryos die before birth. Two heterozygous yellow mice (A^Y A) are crossed. Among the living offspring, what fraction is expected to be yellow?",
     "correct": "2/3",
     "distractors": [
      "1/2",
      "3/4",
      "1/3"
     ],
     "why": "The cross yields 1 A^Y A^Y (lethal), 2 A^Y A (yellow), and 1 AA (non-yellow); removing the lethal class leaves 2 of 3 living mice yellow. Treating all four zygotes as living would mistakenly give 1/2.",
     "n": 4,
     "options": [
      "1/2",
      "2/3",
      "1/3",
      "3/4"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Epistasis",
     "stem": "In Labrador retrievers, B gives black and b gives brown, while E allows pigment and ee produces yellow regardless of B. A black dog (BbEe) is mated with a yellow dog (bbee). What fraction of the offspring is expected to be yellow?",
     "correct": "1/2",
     "distractors": [
      "1/4",
      "3/4",
      "1/8"
     ],
     "why": "BbEe × bbee gives four equally likely genotypes; two are ee (Bbee and bbee) and therefore yellow, so 1/2. Counting only the bb brown class or ignoring epistasis gives the wrong fraction.",
     "n": 5,
     "options": [
      "1/8",
      "3/4",
      "1/4",
      "1/2"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "ABO genetics",
     "stem": "A woman with blood type B and a man with blood type A have a child with blood type O. What is the probability that their next child will have blood type AB?",
     "correct": "1/4",
     "distractors": [
      "1/2",
      "3/4",
      "0"
     ],
     "why": "The type O child shows each parent is heterozygous (I^B i and I^A i); the cross gives 1/4 I^A I^B, 1/4 I^A i, 1/4 I^B i, and 1/4 ii. Thus AB occurs in 1/4 of offspring.",
     "n": 6,
     "options": [
      "3/4",
      "1/2",
      "1/4",
      "0"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked inheritance",
     "stem": "Two parents with normal color vision have a son who is red-green color-blind. What is the probability that their next child, if it is a daughter, will be a carrier of the color-blind allele?",
     "correct": "1/2",
     "distractors": [
      "1/4",
      "3/4",
      "0"
     ],
     "why": "The affected son shows the mother is a carrier (X^C X^c) and the father is normal (X^C Y). Daughters receive X^C from the father and either X^C or X^c from the mother, so half are carriers.",
     "n": 7,
     "options": [
      "1/2",
      "3/4",
      "1/4",
      "0"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Autosomal recessive probability",
     "stem": "A couple has a child with an autosomal recessive disorder; both parents have normal phenotypes. What is the probability that their next two children will both be unaffected?",
     "correct": "9/16",
     "distractors": [
      "3/4",
      "1/4",
      "1/16"
     ],
     "why": "The affected child shows both parents are carriers (Aa × Aa), so each child has a 3/4 chance of being unaffected. Independent events give (3/4)(3/4) = 9/16; 3/4 is the chance for one child.",
     "n": 8,
     "options": [
      "9/16",
      "3/4",
      "1/16",
      "1/4"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Independent assortment",
     "stem": "A diploid cell has 2n = 10, arranged as five homologous pairs. Assuming no crossing over, how many genetically different chromosome combinations can be produced in the gametes by independent assortment?",
     "correct": "32",
     "distractors": [
      "10",
      "25",
      "1024"
     ],
     "why": "Each of the five pairs can orient two ways at metaphase I, giving 2^5 = 32 combinations. Using 2n or 2^10 treats individual chromosomes rather than homologous pairs as the independent units.",
     "n": 9,
     "options": [
      "25",
      "10",
      "32",
      "1024"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis chromosome number",
     "stem": "In a primary spermatocyte with 2n = 6, all three maternal homologs happen to move to the same pole at anaphase I. Assuming normal meiosis II, how many chromosomes will each of the four resulting spermatids have?",
     "correct": "3",
     "distractors": [
      "6",
      "0",
      "12"
     ],
     "why": "Anaphase I separates homologs, so each pole gets one chromosome from each of the three pairs even if all maternal homologs go to one side; meiosis II separates sister chromatids without changing chromosome number. The 6 count reflects missing the reductional division.",
     "n": 10,
     "options": [
      "3",
      "6",
      "12",
      "0"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Sex-chromosome nondisjunction",
     "stem": "A child with Turner syndrome has the karyotype 45,X. The single X chromosome is maternal in origin. Which gamete most likely formed to produce this child?",
     "correct": "A sperm with no sex chromosome",
     "distractors": [
      "An egg with two X chromosomes",
      "A sperm with both an X and a Y chromosome",
      "An egg with no sex chromosome"
     ],
     "why": "If the child's only X is maternal, the father contributed no sex chromosome, so the sperm lacked X or Y. An egg with no sex chromosome would leave the child with only the paternal sex chromosome, not a maternal X.",
     "n": 11,
     "options": [
      "An egg with no sex chromosome",
      "A sperm with no sex chromosome",
      "A sperm with both an X and a Y chromosome",
      "An egg with two X chromosomes"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Sex-linked inheritance",
     "stem": "In a mammal, reciprocal crosses were performed for a rare trait. Cross 1: affected male × unaffected female gave 14 affected daughters and 12 unaffected sons. Cross 2: affected heterozygous female × unaffected male gave 9 affected daughters, 8 unaffected daughters, 9 affected sons, and 7 unaffected sons. Which inheritance pattern best fits both crosses?",
     "correct": "X-linked dominant inheritance",
     "distractors": [
      "Autosomal dominant inheritance",
      "X-linked recessive inheritance",
      "Mitochondrial inheritance"
     ],
     "why": "In Cross 1 an affected father transmits the trait to every daughter and no son, and in Cross 2 a heterozygous mother transmits it to about half of both sexes. Autosomal dominant would allow affected sons in Cross 1, and mitochondrial inheritance would not be transmitted by the father.",
     "n": 12,
     "options": [
      "Autosomal dominant inheritance",
      "Mitochondrial inheritance",
      "X-linked recessive inheritance",
      "X-linked dominant inheritance"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Codominance",
     "stem": "In shorthorn cattle, a red bull crossed with a white cow produced all roan offspring, whose coats contain both red and white hairs. Two roan cattle were then crossed and produced 22 red, 45 roan, and 23 white offspring. Which conclusion is best supported?",
     "correct": "The red and white alleles are codominant, and roan animals are heterozygous.",
     "distractors": [
      "Red is completely dominant to white, and roan animals are heterozygous.",
      "The alleles show incomplete dominance, because heterozygotes have a blended coat color.",
      "The white allele is completely dominant, and roan animals are homozygous."
     ],
     "why": "The 1 red : 2 roan : 1 white ratio shows heterozygotes are roan, and the presence of both red and white hairs shows both alleles are expressed rather than blended. Complete dominance would give a 3:1 ratio, and incomplete dominance would produce an intermediate pigment rather than both colors.",
     "n": 13,
     "options": [
      "Red is completely dominant to white, and roan animals are heterozygous.",
      "The white allele is completely dominant, and roan animals are homozygous.",
      "The alleles show incomplete dominance, because heterozygotes have a blended coat color.",
      "The red and white alleles are codominant, and roan animals are heterozygous."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Gene interactions",
     "stem": "Two true-breeding red-kernel corn lines are crossed. All F1 plants have red kernels. When the F1 plants self-pollinate, 256 offspring are produced: 241 red and 15 white. Which genetic explanation best fits these results?",
     "correct": "Two unlinked genes control color, and a dominant allele at either gene is sufficient for red.",
     "distractors": [
      "One gene controls color, and red is completely dominant to white.",
      "Two complementary genes require a dominant allele at both loci for red.",
      "The two genes are linked, with about 6 map units between them."
     ],
     "why": "241:15 is about 15:1, the ratio expected when two unlinked genes act redundantly and only the double-recessive genotype is white. A single dominant gene would give about 3:1, and complementary genes would give about 9:7.",
     "n": 14,
     "options": [
      "One gene controls color, and red is completely dominant to white.",
      "Two unlinked genes control color, and a dominant allele at either gene is sufficient for red.",
      "Two complementary genes require a dominant allele at both loci for red.",
      "The two genes are linked, with about 6 map units between them."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis",
     "stem": "A diploid organism has 2n = 6. Cells from its meiotic tissue were sorted into four classes by chromosome number, chromatid number, and relative DNA amount: 6 chromosomes with 12 chromatids and 4C; 3 chromosomes with 6 chromatids and 2C; 6 chromosomes with 6 chromatids and 2C; 3 chromosomes with 3 chromatids and 1C. Which class best represents a cell in anaphase II?",
     "correct": "6 chromosomes, 6 chromatids, 2C DNA",
     "distractors": [
      "6 chromosomes, 12 chromatids, 4C DNA",
      "3 chromosomes, 6 chromatids, 2C DNA",
      "3 chromosomes, 3 chromatids, 1C DNA"
     ],
     "why": "After meiosis I the cell has 3 duplicated chromosomes (3 chromosomes, 6 chromatids, 2C DNA); at anaphase II sister chromatids separate, so the chromosome count becomes 6 while DNA stays 2C until cytokinesis. The 3-chromosome, 6-chromatid class is metaphase II, not anaphase II.",
     "n": 15,
     "options": [
      "6 chromosomes, 6 chromatids, 2C DNA",
      "6 chromosomes, 12 chromatids, 4C DNA",
      "3 chromosomes, 6 chromatids, 2C DNA",
      "3 chromosomes, 3 chromatids, 1C DNA"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Pedigree analysis",
     "stem": "A rare condition appears in a family in which both parents have normal phenotypes. They have four children: two affected daughters, one affected son, and one unaffected son. Which inheritance pattern is most strongly supported for this condition?",
     "correct": "Autosomal recessive",
     "distractors": [
      "X-linked recessive",
      "X-linked dominant",
      "Y-linked"
     ],
     "why": "Unaffected parents with affected children indicate a recessive condition, and affected daughters rule out X-linked recessive because their unaffected father would have to contribute a normal X. X-linked dominant and Y-linked cannot produce affected children from these parents.",
     "n": 16,
     "options": [
      "X-linked dominant",
      "X-linked recessive",
      "Autosomal recessive",
      "Y-linked"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Testcross",
     "stem": "A tall pea plant of unknown genotype is crossed with a short plant. Among 100 offspring, 48 are tall and 52 are short. In peas, tall is completely dominant to short. What is the tall parent's genotype, and what fraction of its gametes carries the tall allele?",
     "correct": "Tt; 1/2",
     "distractors": [
      "TT; 1",
      "tt; 0",
      "Tt; 1/4"
     ],
     "why": "A 1:1 tall-to-short ratio from a cross to a short (tt) parent shows the tall parent is heterozygous Tt, so half its gametes carry T. Assuming tall must mean TT would predict all tall offspring, and 1/4 is the chance of a tt offspring, not the fraction of T gametes.",
     "n": 17,
     "options": [
      "Tt; 1/4",
      "Tt; 1/2",
      "TT; 1",
      "tt; 0"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Gene-environment interaction",
     "stem": "Rabbits with genotype C^ch C are raised at 20°C or 30°C. At 20°C, 40 of 40 are dark-eared; at 30°C, 38 of 40 are white. Rabbits of genotype CC are dark at both temperatures, and cc are white at both temperatures. Which conclusion best fits these data?",
     "correct": "The C^ch allele allows pigment only below a temperature threshold, so phenotype depends on both genotype and environment.",
     "distractors": [
      "The C^ch allele is codominant with C at 20°C, producing dark ears.",
      "Temperature changes the C^ch allele into c in body cells at 30°C.",
      "The trait is sex-linked, since only one sex was scored at 30°C."
     ],
     "why": "The same C^ch C genotype produces dark ears at 20°C but white fur at 30°C, while CC and cc do not change, so temperature modifies expression of C^ch rather than changing allele dominance or DNA sequence. Codominance would not turn off pigment at one temperature.",
     "n": 18,
     "options": [
      "The C^ch allele allows pigment only below a temperature threshold, so phenotype depends on both genotype and environment.",
      "The C^ch allele is codominant with C at 20°C, producing dark ears.",
      "Temperature changes the C^ch allele into c in body cells at 30°C.",
      "The trait is sex-linked, since only one sex was scored at 30°C."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Pleiotropy",
     "stem": "In a mouse line, every one of 120 animals carrying a particular mutant allele has white fur, crossed eyes, and deafness. Their 118 siblings without the allele have none of these traits, and no other traits differ. Which conclusion is best supported?",
     "correct": "One allele affects several distinct traits, which is pleiotropy.",
     "distractors": [
      "Three separate genes must be linked so tightly that they always cosegregate.",
      "The allele is recessive because it affects more than one trait.",
      "The traits show incomplete dominance because each has an intermediate form."
     ],
     "why": "A single allele consistently producing three unrelated phenotypes indicates pleiotropy, not three linked genes or a dominance relationship. Incomplete dominance and recessiveness concern allele expression, not the number of traits affected.",
     "n": 19,
     "options": [
      "Three separate genes must be linked so tightly that they always cosegregate.",
      "The allele is recessive because it affects more than one trait.",
      "The traits show incomplete dominance because each has an intermediate form.",
      "One allele affects several distinct traits, which is pleiotropy."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Variable expressivity",
     "stem": "Twelve people who inherit the same dominant allele all have hearing loss, but five cases are mild, four are moderate, and three are severe. No affected person has normal hearing, and no other symptoms occur. Which conclusion is best supported?",
     "correct": "The allele shows variable expressivity, because all carriers express the trait but with different severity.",
     "distractors": [
      "The allele shows incomplete penetrance, because severity ranges from mild to severe.",
      "The allele is codominant with the normal allele, because there are three severity classes.",
      "The trait is polygenic, because a single allele produces three separate phenotypes."
     ],
     "why": "Penetrance is the proportion of carriers showing any phenotype; here all carriers are affected, so the variation in severity reflects variable expressivity. Incomplete penetrance would mean some carriers have normal hearing.",
     "n": 20,
     "options": [
      "The trait is polygenic, because a single allele produces three separate phenotypes.",
      "The allele shows variable expressivity, because all carriers express the trait but with different severity.",
      "The allele shows incomplete penetrance, because severity ranges from mild to severe.",
      "The allele is codominant with the normal allele, because there are three severity classes."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Bacterial genetics",
     "stem": "In a mating between an F+ donor and an F− recipient, 80% of recipient cells become ampicillin resistant and F+, but only 0.01% become able to synthesize leucine. Which conclusion best fits these data?",
     "correct": "The F factor is transferred efficiently and carries the ampicillin-resistance gene, while the leucine gene remains chromosomal.",
     "distractors": [
      "The leucine gene is carried on the F factor and transferred at high frequency.",
      "The F factor transfers the entire donor chromosome, including leucine, at high frequency.",
      "The recipient cells become Hfr because they receive the donor chromosome first."
     ],
     "why": "High transfer of ampicillin resistance and F+ status shows the plasmid F factor moves efficiently, and its ampR gene goes with it; the leucine marker is transferred only rarely, so it is chromosomal. Assuming all donor genes transfer together confuses F-factor transfer with Hfr chromosomal transfer.",
     "n": 21,
     "options": [
      "The F factor transfers the entire donor chromosome, including leucine, at high frequency.",
      "The leucine gene is carried on the F factor and transferred at high frequency.",
      "The F factor is transferred efficiently and carries the ampicillin-resistance gene, while the leucine gene remains chromosomal.",
      "The recipient cells become Hfr because they receive the donor chromosome first."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Repeat expansion",
     "stem": "In a family, a dominant disorder begins at about age 55 in the grandfather, age 35 in his daughter, and age 12 in her son. Each affected person has the same gene with a trinucleotide repeat that is longer than the repeat in the affected parent. Which explanation best fits these observations?",
     "correct": "The repeat expands to a longer length in each generation, causing earlier onset.",
     "distractors": [
      "The disorder shows incomplete penetrance, so symptoms appear at different ages by chance.",
      "The trait is maternally inherited through mitochondrial DNA, which shortens in each generation.",
      "The allele is incompletely dominant, so severity decreases with each generation."
     ],
     "why": "The repeat length increases across generations and onset becomes earlier, the pattern of anticipation caused by an unstable repeat expansion. Incomplete penetrance would not produce a consistent parent-to-child increase in repeat length and earlier onset.",
     "n": 22,
     "options": [
      "The trait is maternally inherited through mitochondrial DNA, which shortens in each generation.",
      "The disorder shows incomplete penetrance, so symptoms appear at different ages by chance.",
      "The allele is incompletely dominant, so severity decreases with each generation.",
      "The repeat expands to a longer length in each generation, causing earlier onset."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Population Genetics",
     "stem": "In a sample of 200 individuals, genotypes at one locus are 72 AA, 96 Aa, and 32 aa. What is the frequency of allele A in this sample?",
     "correct": "0.60",
     "distractors": [
      "0.36",
      "0.48",
      "0.40"
     ],
     "why": "Allele A occurs 2(72) + 96 = 240 times among 400 total alleles, so 240/400 = 0.60. The 0.36 distractor is the AA genotype frequency, and 0.48 is the heterozygote frequency.",
     "n": 23,
     "options": [
      "0.60",
      "0.48",
      "0.36",
      "0.40"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Gene Regulation",
     "stem": "E. coli is growing in medium with abundant tryptophan. Which sequence best describes how the trp operon is regulated under these conditions?",
     "correct": "Tryptophan binds the repressor as a corepressor, allowing the repressor to bind the operator and block transcription.",
     "distractors": [
      "Tryptophan binds the operator directly, physically blocking RNA polymerase from transcribing the genes.",
      "Tryptophan binds the repressor and prevents it from binding the operator, so transcription continues.",
      "Tryptophan binds the promoter and recruits RNA polymerase, increasing transcription of the operon."
     ],
     "why": "High tryptophan makes the corepressor-repressor complex active, so it binds the operator and shuts down the operon. The second distractor wrongly applies the lac operon inducer logic to the trp operon.",
     "n": 24,
     "options": [
      "Tryptophan binds the repressor and prevents it from binding the operator, so transcription continues.",
      "Tryptophan binds the operator directly, physically blocking RNA polymerase from transcribing the genes.",
      "Tryptophan binds the repressor as a corepressor, allowing the repressor to bind the operator and block transcription.",
      "Tryptophan binds the promoter and recruits RNA polymerase, increasing transcription of the operon."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Bacterial Genetics",
     "stem": "A phage lysate is prepared from a leu+ donor strain of E. coli and treated with DNase. The lysate is then used to infect a leu− recipient strain. Some recipient cells become leu+ even though no phage particles carry a complete phage genome. Which process best explains the appearance of leu+ recombinants?",
     "correct": "Transduction: phage particles accidentally packaged donor bacterial DNA, which recombined into the recipient chromosome.",
     "distractors": [
      "Conjugation: a pilus transferred the donor leu+ allele directly to recipient cells.",
      "Transformation: recipient cells took up free donor DNA remaining in the medium.",
      "Reversion: the leu− mutation mutated back to leu+ at a high frequency."
     ],
     "why": "DNase rules out transformation, and the phage lysate provides no cell-to-cell contact for conjugation. Phage-mediated transfer of donor bacterial DNA is transduction.",
     "n": 25,
     "options": [
      "Transduction: phage particles accidentally packaged donor bacterial DNA, which recombined into the recipient chromosome.",
      "Conjugation: a pilus transferred the donor leu+ allele directly to recipient cells.",
      "Reversion: the leu− mutation mutated back to leu+ at a high frequency.",
      "Transformation: recipient cells took up free donor DNA remaining in the medium."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Mutation",
     "stem": "A single-base substitution in a coding exon changes the codon GAA to GAG. Both codons specify glutamate. Which conclusion about this mutation is best supported?",
     "correct": "It is a silent mutation and does not change the amino acid sequence of the protein.",
     "distractors": [
      "It is a missense mutation and replaces glutamate with a different amino acid.",
      "It is a nonsense mutation and causes premature termination of translation.",
      "It is a frameshift mutation and alters all downstream codons."
     ],
     "why": "Because GAA and GAG both encode glutamate, the substitution does not alter the polypeptide. The distractors confuse silent substitutions with missense, nonsense, and frameshift mutations.",
     "n": 26,
     "options": [
      "It is a frameshift mutation and alters all downstream codons.",
      "It is a nonsense mutation and causes premature termination of translation.",
      "It is a missense mutation and replaces glutamate with a different amino acid.",
      "It is a silent mutation and does not change the amino acid sequence of the protein."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Gene Regulation",
     "stem": "In a cell, a microRNA binds with partial complementarity to the 3′ UTR of a target mRNA. The total amount of the mRNA is unchanged, but the amount of protein it encodes drops sharply. Which level of gene regulation is best supported?",
     "correct": "Post-transcriptional regulation: the microRNA blocks translation of the mRNA.",
     "distractors": [
      "Transcriptional regulation: the microRNA prevents RNA polymerase from binding the promoter.",
      "Post-translational regulation: the microRNA causes the finished protein to be degraded.",
      "DNA replication regulation: the microRNA prevents the gene from being copied."
     ],
     "why": "Unchanged mRNA with reduced protein points to translational repression after transcription. The distractors place the microRNA at the wrong level of gene expression.",
     "n": 27,
     "options": [
      "Transcriptional regulation: the microRNA prevents RNA polymerase from binding the promoter.",
      "Post-transcriptional regulation: the microRNA blocks translation of the mRNA.",
      "Post-translational regulation: the microRNA causes the finished protein to be degraded.",
      "DNA replication regulation: the microRNA prevents the gene from being copied."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis",
     "stem": "During prophase I, a crossover occurs between two sister chromatids of the same homolog rather than between nonsister chromatids. Assume the sister chromatids carry identical alleles. What is the most likely effect on the allele combinations in the four resulting gametes?",
     "correct": "No new allele combination is produced, because the exchanged segments carry identical alleles.",
     "distractors": [
      "Two recombinant gametes and two parental gametes are produced, increasing genetic variation.",
      "All four gametes become recombinant because the sister chromatids exchange equal segments.",
      "The homologs fail to separate at anaphase I, producing nondisjunction."
     ],
     "why": "Crossing over generates new allele combinations only when nonsister chromatids carrying different alleles exchange segments. Sister chromatids are identical, so their exchange does not create recombinant gametes.",
     "n": 28,
     "options": [
      "Two recombinant gametes and two parental gametes are produced, increasing genetic variation.",
      "The homologs fail to separate at anaphase I, producing nondisjunction.",
      "All four gametes become recombinant because the sister chromatids exchange equal segments.",
      "No new allele combination is produced, because the exchanged segments carry identical alleles."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Inheritance",
     "stem": "A child has a rare condition caused by a dominant allele on an autosome. Both parents have normal phenotypes, and genetic testing shows neither parent carries the allele in their blood. Which explanation is most likely?",
     "correct": "A new mutation arose in one parent's germline and was passed to the child in a gamete.",
     "distractors": [
      "Both parents are carriers of the dominant allele but do not express it.",
      "The child inherited two recessive alleles, one from each parent.",
      "The mutation occurred in the child's skin cells after fertilization."
     ],
     "why": "A dominant allele is not hidden in a carrier, and neither parent carries it in blood; a new germline mutation is the best fit. The first distractor wrongly treats a dominant allele like a recessive carrier allele.",
     "n": 29,
     "options": [
      "A new mutation arose in one parent's germline and was passed to the child in a gamete.",
      "The mutation occurred in the child's skin cells after fertilization.",
      "Both parents are carriers of the dominant allele but do not express it.",
      "The child inherited two recessive alleles, one from each parent."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Epigenetics",
     "stem": "A drug inhibits histone deacetylase in a cultured cell. Which change is most likely to occur at a gene that was previously transcriptionally silent?",
     "correct": "Histones become more acetylated, chromatin loosens, and transcription of the gene may increase.",
     "distractors": [
      "Histones become more methylated, chromatin condenses, and transcription decreases.",
      "DNA polymerase is blocked, preventing replication of the gene.",
      "The gene's mRNA is spliced differently because deacetylase controls splice sites."
     ],
     "why": "Histone acetylation neutralizes positive charges and loosens histone-DNA binding, so inhibiting deacetylase increases acetylation and can activate transcription. The first distractor confuses acetylation with methylation.",
     "n": 30,
     "options": [
      "Histones become more methylated, chromatin condenses, and transcription decreases.",
      "The gene's mRNA is spliced differently because deacetylase controls splice sites.",
      "DNA polymerase is blocked, preventing replication of the gene.",
      "Histones become more acetylated, chromatin loosens, and transcription of the gene may increase."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "DNA Repair",
     "stem": "A cytosine in a cell's DNA spontaneously deaminates to uracil, creating a G–U base pair. Which repair pathway most directly corrects this lesion before replication?",
     "correct": "Base excision repair removes the uracil and replaces it with cytosine.",
     "distractors": [
      "Nucleotide excision repair removes a long patch around the distortion.",
      "Mismatch repair removes the newly synthesized strand opposite the uracil.",
      "Nonhomologous end joining cuts and rejoins the DNA backbone."
     ],
     "why": "Uracil is recognized and removed by a glycosylase in base excision repair, then replaced with cytosine. The distractors confuse this with bulky-lesion repair, mismatch repair, and double-strand break repair.",
     "n": 31,
     "options": [
      "Mismatch repair removes the newly synthesized strand opposite the uracil.",
      "Base excision repair removes the uracil and replaces it with cytosine.",
      "Nucleotide excision repair removes a long patch around the distortion.",
      "Nonhomologous end joining cuts and rejoins the DNA backbone."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cancer Genetics",
     "stem": "A child inherits one nonfunctional copy of the RB1 tumor-suppressor gene from a parent. A retinal cell later loses the other functional copy through a somatic mutation. Why does this cell become a tumor cell?",
     "correct": "Both copies of the tumor-suppressor gene are now inactive, so the cell-cycle brake is lost.",
     "distractors": [
      "The remaining functional copy is converted into an oncogene by the mutation.",
      "One mutant copy is enough to activate the cell cycle because tumor-suppressor alleles are dominant.",
      "The inherited mutation causes chromosome nondisjunction, producing extra copies of RB1."
     ],
     "why": "Tumor-suppressor genes usually require loss of both copies to remove the cell-cycle brake, which is the two-hit model. The distractors wrongly treat RB1 as a dominant oncogene or as a cause of nondisjunction.",
     "n": 32,
     "options": [
      "One mutant copy is enough to activate the cell cycle because tumor-suppressor alleles are dominant.",
      "The inherited mutation causes chromosome nondisjunction, producing extra copies of RB1.",
      "Both copies of the tumor-suppressor gene are now inactive, so the cell-cycle brake is lost.",
      "The remaining functional copy is converted into an oncogene by the mutation."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Chromosomal Mutation",
     "stem": "During meiosis, two homologs misalign at a region containing repeated sequences, and a crossover occurs at different positions in the repeats. What is the most likely result in the two recombinant chromatids?",
     "correct": "One chromatid has a duplicated segment and the other has a deletion of that segment.",
     "distractors": [
      "Both chromatids have the normal sequence because the repeats align the crossover correctly.",
      "One chromatid has a reciprocal translocation with a nonhomologous chromosome.",
      "Both chromatids have an inversion of the repeated segment."
     ],
     "why": "Misaligned repeated sequences cause unequal crossing over, producing one duplicated and one deleted chromatid. The distractors confuse unequal crossing over with normal alignment, translocation, or inversion.",
     "n": 33,
     "options": [
      "One chromatid has a duplicated segment and the other has a deletion of that segment.",
      "One chromatid has a reciprocal translocation with a nonhomologous chromosome.",
      "Both chromatids have an inversion of the repeated segment.",
      "Both chromatids have the normal sequence because the repeats align the crossover correctly."
     ],
     "answer": "A"
    }
   ]
  },
  {
   "set": 8,
   "generated": "2026-12-27",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "Meiosis — centromere mapping",
     "stem": "In a Sordaria cross, 200 asci were scored: 140 showed a 4:4 spore pattern, and 60 showed 2:2:2:2 or 2:4:2 patterns. What map distance separates this gene from its centromere?",
     "correct": "15 map units",
     "distractors": [
      "30 map units",
      "7.5 map units",
      "60 map units"
     ],
     "why": "The 60 recombinant asci are 30% of the total; centromere distance is half the recombinant-ascus percentage, giving 15 map units. The 30-map-unit choice forgets the halving step.",
     "n": 1,
     "options": [
      "30 map units",
      "15 map units",
      "7.5 map units",
      "60 map units"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Maternal inheritance",
     "stem": "A rare disorder is traced in a family: an affected mother has 4 children, all affected; two affected fathers have 7 children, none affected. Both sexes can be affected. If an affected woman in this family has children, what proportion is expected to be affected?",
     "correct": "All of her children",
     "distractors": [
      "None of her children",
      "About half of her children",
      "About one-quarter of her children"
     ],
     "why": "The pattern follows the egg cytoplasm: affected mothers transmit the condition and affected fathers do not, as with mitochondrial DNA. The one-half and one-quarter options assume nuclear X-linked or autosomal recessive inheritance.",
     "n": 2,
     "options": [
      "All of her children",
      "About half of her children",
      "None of her children",
      "About one-quarter of her children"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Sex-specific recombination",
     "stem": "Two genes were tested in Drosophila. An AB/ab female testcrossed to ab/ab gave 450 AB, 450 ab, 50 Ab, and 50 aB offspring out of 1000. An AB/ab male testcrossed to ab/ab gave 500 AB and 500 ab out of 1000. What do these results show?",
     "correct": "The genes are linked, and crossing over occurred in the female but not the male.",
     "distractors": [
      "The genes assort independently in both sexes.",
      "The genes are on the X chromosome.",
      "The male had the higher recombination frequency."
     ],
     "why": "The female's 100 recombinant offspring give a 10% recombination frequency, while the male's zero recombinants show no crossing over; independent assortment would give 25% recombinants in both. The X-linked option is unsupported because both sexes were testcrossed and the male showed no recombination.",
     "n": 3,
     "options": [
      "The genes are on the X chromosome.",
      "The male had the higher recombination frequency.",
      "The genes assort independently in both sexes.",
      "The genes are linked, and crossing over occurred in the female but not the male."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Complementary gene action",
     "stem": "Two true-breeding white-flowered plants were crossed. All F1 plants had purple flowers. In the F2, 270 plants were purple and 210 were white. Which conclusion best explains these results?",
     "correct": "Two different loci are required for purple pigment, and each white parent supplies a dominant allele at a different locus.",
     "distractors": [
      "One locus shows incomplete dominance, with heterozygotes intermediate in color.",
      "Either of two dominant alleles alone is enough to make purple pigment.",
      "A recessive allele at one locus blocks purple pigment made by another locus."
     ],
     "why": "The 270:210 ratio is 9:7, the hallmark of complementary genes: both dominant alleles are needed, so only double-dominant F2 plants are purple. The 15:1 idea would give mostly purple, and incomplete dominance would give an intermediate phenotype.",
     "n": 4,
     "options": [
      "Two different loci are required for purple pigment, and each white parent supplies a dominant allele at a different locus.",
      "One locus shows incomplete dominance, with heterozygotes intermediate in color.",
      "Either of two dominant alleles alone is enough to make purple pigment.",
      "A recessive allele at one locus blocks purple pigment made by another locus."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Balancing selection",
     "stem": "In a malaria-endemic region, survival to adulthood was measured: HbAA 20%, HbAS 85%, and HbSS 5%. After many generations, the HbS allele remains common rather than disappearing. Which explanation best fits these data?",
     "correct": "Heterozygotes have the highest fitness, so balancing selection maintains both alleles.",
     "distractors": [
      "The HbS allele is dominant and gives malaria resistance to all carriers.",
      "The HbS allele is neutral, so its frequency changes only by chance.",
      "New HbS mutations arise each generation fast enough to replace the lost allele."
     ],
     "why": "HbAS has the highest survival (85%), while both homozygotes do poorly, so selection favors heterozygotes and keeps HbS at a stable frequency. The neutral and recurrent-mutation choices cannot explain the high survival advantage of HbAS.",
     "n": 5,
     "options": [
      "The HbS allele is dominant and gives malaria resistance to all carriers.",
      "New HbS mutations arise each generation fast enough to replace the lost allele.",
      "Heterozygotes have the highest fitness, so balancing selection maintains both alleles.",
      "The HbS allele is neutral, so its frequency changes only by chance."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Somatic-cell mapping",
     "stem": "Human–mouse hybrid cell lines were tested for human enzyme H and for retained human chromosomes: line 1, H present, chromosomes 2 and 11; line 2, H present, chromosomes 5 and 11; line 3, H absent, chromosomes 2 and 5; line 4, H absent, chromosomes 2, 5, and 12. Which chromosome most likely carries the gene for enzyme H?",
     "correct": "Chromosome 11",
     "distractors": [
      "Chromosome 2",
      "Chromosome 5",
      "Chromosome 12"
     ],
     "why": "Only chromosome 11 is present in both enzyme-positive lines and absent from both enzyme-negative lines. Chromosomes 2 and 5 appear in negative lines, and chromosome 12 appears in only one negative line.",
     "n": 6,
     "options": [
      "Chromosome 12",
      "Chromosome 2",
      "Chromosome 5",
      "Chromosome 11"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis I nondisjunction",
     "stem": "A man is heterozygous for a chromosome marker, with allele M on one homolog and allele m on the other. One of his sperm contains both M and m. Which meiotic event most likely produced this sperm?",
     "correct": "Nondisjunction of homologous chromosomes during meiosis I",
     "distractors": [
      "Nondisjunction of sister chromatids during meiosis II",
      "Crossing over between nonsister chromatids during prophase I",
      "Normal segregation followed by failure of cytokinesis after meiosis II"
     ],
     "why": "A sperm carrying both homolog alleles must have received two homologous chromosomes, which results from meiosis I nondisjunction. Meiosis II nondisjunction would yield two copies of the same allele (MM or mm), and crossing over alone does not make a sperm disomic.",
     "n": 7,
     "options": [
      "Nondisjunction of homologous chromosomes during meiosis I",
      "Nondisjunction of sister chromatids during meiosis II",
      "Crossing over between nonsister chromatids during prophase I",
      "Normal segregation followed by failure of cytokinesis after meiosis II"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "X inactivation",
     "stem": "A woman with a 46,XX karyotype is heterozygous for an X-linked recessive disorder. Tests show that in 82% of her cells the mutant X is the active one, and she has mild symptoms. Which explanation best fits this observation?",
     "correct": "Skewed X-chromosome inactivation leaves most of her cells expressing the mutant allele.",
     "distractors": [
      "She is actually homozygous for the mutant allele because of uniparental disomy.",
      "The mutant allele is dominant in females and is expressed in every cell.",
      "Nondisjunction has deleted the normal X chromosome from most of her cells."
     ],
     "why": "In each XX cell one X is inactivated; if inactivation is skewed toward the normal X in most cells, the recessive allele is expressed and can cause symptoms in a heterozygote. The uniparental-disomy and deletion choices would change her genotype or karyotype, which the data do not show.",
     "n": 8,
     "options": [
      "Nondisjunction has deleted the normal X chromosome from most of her cells.",
      "The mutant allele is dominant in females and is expressed in every cell.",
      "Skewed X-chromosome inactivation leaves most of her cells expressing the mutant allele.",
      "She is actually homozygous for the mutant allele because of uniparental disomy."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked lethal allele",
     "stem": "In Drosophila, a recessive allele on the X chromosome is lethal during development. Heterozygous females were crossed with normal males. Among 300 adult offspring, 200 were female and 100 were male, and no lethal-allele males appeared. Which explanation best fits these data?",
     "correct": "Hemizygous males carrying the recessive lethal allele die before adulthood, leaving a 2:1 female-to-male ratio.",
     "distractors": [
      "A dominant autosomal lethal allele kills both male and female embryos.",
      "The lethal allele is on the Y chromosome and kills only females.",
      "Nondisjunction of the X chromosome explains the excess of females."
     ],
     "why": "Half the male zygotes inherit the X-linked recessive lethal allele and die, while all females survive; survivors are therefore two females for every one male. An autosomal lethal would reduce both sexes, and a Y-linked allele could not be carried by females.",
     "n": 9,
     "options": [
      "Nondisjunction of the X chromosome explains the excess of females.",
      "A dominant autosomal lethal allele kills both male and female embryos.",
      "Hemizygous males carrying the recessive lethal allele die before adulthood, leaving a 2:1 female-to-male ratio.",
      "The lethal allele is on the Y chromosome and kills only females."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Additive polygenic inheritance",
     "stem": "In a plant, kernel shade is controlled by additive alleles at independently assorting loci, with each dominant allele adding one shade. Among 640 offspring, the five shade classes occurred as 40, 160, 240, 160, and 40. How many loci control this trait?",
     "correct": "Two loci",
     "distractors": [
      "One locus",
      "Three loci",
      "Four loci"
     ],
     "why": "The 40:160:240:160:40 counts simplify to 1:4:6:4:1, the binomial coefficients expected for two additive loci. One locus would give only three classes, and three or four loci would give more than five classes.",
     "n": 10,
     "options": [
      "Three loci",
      "Two loci",
      "Four loci",
      "One locus"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked dominant inheritance",
     "stem": "A man with an X-linked dominant condition (X^R Y) and an unaffected woman (X^r X^r) plan to have children. Assuming sons and daughters are equally likely, what fraction of their children are expected to be affected?",
     "correct": "1/2",
     "distractors": [
      "1",
      "0",
      "1/4"
     ],
     "why": "Daughters receive the father's X^R and are affected, while sons receive his Y and are unaffected, so all daughters—half of the children—are affected. The value 1/4 confuses this with a recessive carrier cross, and 0 assumes only mothers transmit X-linked alleles.",
     "n": 11,
     "options": [
      "1",
      "0",
      "1/2",
      "1/4"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Extranuclear inheritance",
     "stem": "A woman with a mitochondrial myopathy and an unaffected man have eight children, all affected. Her affected brother and an unaffected woman have five daughters and two sons, none affected. Which inheritance pattern best explains both families?",
     "correct": "Mitochondrial inheritance, because affected mothers pass the condition to all children while affected fathers pass it to none.",
     "distractors": [
      "X-linked dominant inheritance, because an affected mother can transmit the allele to children of either sex.",
      "X-linked recessive inheritance, because the condition appears in males but not in children of affected fathers.",
      "Autosomal dominant inheritance, because an affected mother appears in every generation and an affected father need not transmit."
     ],
     "why": "Mitochondrial DNA is inherited through the egg, so affected mothers transmit it to all offspring and affected fathers to none. The X-linked dominant option fails because affected fathers would transmit to daughters, and autosomal dominant would not give all-or-none transmission by parent sex.",
     "n": 12,
     "options": [
      "Mitochondrial inheritance, because affected mothers pass the condition to all children while affected fathers pass it to none.",
      "Autosomal dominant inheritance, because an affected mother appears in every generation and an affected father need not transmit.",
      "X-linked dominant inheritance, because an affected mother can transmit the allele to children of either sex.",
      "X-linked recessive inheritance, because the condition appears in males but not in children of affected fathers."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Double fertilization",
     "stem": "A diploid angiosperm has 2n = 18. In its embryo sac, the two polar nuclei fuse with one sperm nucleus to form the endosperm. How many chromosomes are present in each endosperm cell?",
     "correct": "27 chromosomes, because each polar nucleus has 9 and the sperm has 9.",
     "distractors": [
      "18 chromosomes, because the two polar nuclei fuse without adding the sperm nucleus.",
      "9 chromosomes, because the endosperm develops from a single haploid nucleus.",
      "36 chromosomes, because the endosperm is produced by fusion of two diploid nuclei and a diploid sperm."
     ],
     "why": "The diploid sporophyte (2n = 18) makes haploid nuclei with n = 9; two polar nuclei (9 + 9) plus one sperm (9) give 27. The 18 distractors treat the endosperm as just the fused polar nuclei, forgetting the second fertilization.",
     "n": 13,
     "options": [
      "36 chromosomes, because the endosperm is produced by fusion of two diploid nuclei and a diploid sperm.",
      "18 chromosomes, because the two polar nuclei fuse without adding the sperm nucleus.",
      "27 chromosomes, because each polar nucleus has 9 and the sperm has 9.",
      "9 chromosomes, because the endosperm develops from a single haploid nucleus."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Hardy–Weinberg with multiple alleles",
     "stem": "In a large population at Hardy–Weinberg equilibrium, the allele frequencies at the ABO locus are I^A = 0.3, I^B = 0.2, and i = 0.5. What fraction of people are expected to have blood type A?",
     "correct": "0.39, the sum of the I^A I^A and I^A i frequencies.",
     "distractors": [
      "0.09, the frequency of I^A I^A homozygotes alone.",
      "0.30, the frequency of I^A i heterozygotes alone.",
      "0.12, the frequency of I^A I^B heterozygotes."
     ],
     "why": "Type A includes both I^A I^A (0.3^2 = 0.09) and I^A i (2 × 0.3 × 0.5 = 0.30), totaling 0.39. The 0.09 and 0.30 distractors count only one of the two type-A genotypes.",
     "n": 14,
     "options": [
      "0.30, the frequency of I^A i heterozygotes alone.",
      "0.09, the frequency of I^A I^A homozygotes alone.",
      "0.39, the sum of the I^A I^A and I^A i frequencies.",
      "0.12, the frequency of I^A I^B heterozygotes."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Recombinant DNA",
     "stem": "A 5.0 kb plasmid has a single EcoRI site. A 1.0 kb DNA fragment with EcoRI ends is inserted into that site, and the recombinant plasmid is digested again with EcoRI. What band sizes appear on a gel?",
     "correct": "5.0 kb and 1.0 kb, because EcoRI cuts the vector and insert apart.",
     "distractors": [
      "6.0 kb only, because the recombinant plasmid has lost its EcoRI site.",
      "1.0 kb and 6.0 kb, because the total plasmid length is cut at the insert ends.",
      "5.0 kb only, because the inserted fragment is not flanked by EcoRI sites."
     ],
     "why": "The insert was ligated into the plasmid's EcoRI site, recreating EcoRI sites at both junctions, so digestion releases the 5.0 kb vector and 1.0 kb insert. The 6.0 kb option mistakes the intact recombinant plasmid for a digestion product.",
     "n": 15,
     "options": [
      "5.0 kb and 1.0 kb, because EcoRI cuts the vector and insert apart.",
      "1.0 kb and 6.0 kb, because the total plasmid length is cut at the insert ends.",
      "6.0 kb only, because the recombinant plasmid has lost its EcoRI site.",
      "5.0 kb only, because the inserted fragment is not flanked by EcoRI sites."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "CRISPR gene editing",
     "stem": "A researcher uses CRISPR-Cas9 with one guide RNA matching exon 1 of a human gene. Repair occurs by nonhomologous end joining, which here adds or removes one or two bases at the cut. What is the most likely result?",
     "correct": "A frameshift near the start of the coding sequence, usually producing a nonfunctional protein.",
     "distractors": [
      "A precise base substitution that leaves the reading frame unchanged.",
      "The entire coding region is deleted cleanly between two cut sites.",
      "The gene is silenced by added methyl groups without any change in sequence."
     ],
     "why": "Nonhomologous end joining is error-prone; a one- or two-base insertion or deletion in exon 1 shifts the reading frame and usually destroys protein function. The precise-substitution option describes homology-directed repair, which requires a template and is not indicated here.",
     "n": 16,
     "options": [
      "A precise base substitution that leaves the reading frame unchanged.",
      "A frameshift near the start of the coding sequence, usually producing a nonfunctional protein.",
      "The entire coding region is deleted cleanly between two cut sites.",
      "The gene is silenced by added methyl groups without any change in sequence."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cell signaling",
     "stem": "In liver cells, epinephrine activates a Gs-coupled receptor. A mutant Gαs subunit binds GTP but cannot hydrolyze it. When epinephrine is removed, which outcome is most likely?",
     "correct": "cAMP remains elevated and glycogen breakdown stays switched on.",
     "distractors": [
      "cAMP falls rapidly because the G protein cannot remain active.",
      "Signaling switches to the phospholipase C pathway and produces IP3.",
      "Epinephrine can no longer bind the receptor, so no signal begins."
     ],
     "why": "Normally Gαs turns itself off by hydrolyzing GTP; the mutant stays GTP-bound and keeps adenylyl cyclase active, so cAMP and PKA signaling persist. The cAMP-falls option assumes the G protein shuts off normally.",
     "n": 17,
     "options": [
      "Epinephrine can no longer bind the receptor, so no signal begins.",
      "cAMP remains elevated and glycogen breakdown stays switched on.",
      "Signaling switches to the phospholipase C pathway and produces IP3.",
      "cAMP falls rapidly because the G protein cannot remain active."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Cellular respiration",
     "stem": "A muscle cell is treated with cyanide, which blocks cytochrome c oxidase in the electron transport chain. Oxygen is still present, and glycolysis plus fermentation continue. What happens to oxygen consumption and ATP yield per glucose?",
     "correct": "Oxygen consumption stops, and ATP yield drops to the 2 ATP from glycolysis.",
     "distractors": [
      "Oxygen consumption continues, but ATP yield drops to 2 ATP from glycolysis.",
      "Oxygen consumption stops, but ATP yield remains about 30 ATP from oxidative phosphorylation.",
      "Oxygen consumption continues, and ATP yield remains about 30 ATP from oxidative phosphorylation."
     ],
     "why": "Cytochrome c oxidase is the terminal oxidase that passes electrons to O2, so blocking it stops O2 consumption and oxidative phosphorylation; fermentation yields only the 2 net ATP of glycolysis. The options keeping oxygen use confuse cyanide with an uncoupler that only reduces ATP synthesis.",
     "n": 18,
     "options": [
      "Oxygen consumption continues, but ATP yield drops to 2 ATP from glycolysis.",
      "Oxygen consumption continues, and ATP yield remains about 30 ATP from oxidative phosphorylation.",
      "Oxygen consumption stops, and ATP yield drops to the 2 ATP from glycolysis.",
      "Oxygen consumption stops, but ATP yield remains about 30 ATP from oxidative phosphorylation."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Enzyme inhibition",
     "stem": "An enzyme was assayed at 2 mM substrate and at saturating substrate. Without inhibitor, rates were 20 and 100 units; with 5 mM inhibitor, rates were 5 and 100 units. Which description of the inhibitor is best supported?",
     "correct": "Competitive: it raises the substrate concentration needed for half-maximal rate but does not change Vmax.",
     "distractors": [
      "Noncompetitive: it lowers Vmax without changing the substrate concentration needed for half-maximal rate.",
      "Uncompetitive: it binds only the enzyme–substrate complex and lowers both Km and Vmax.",
      "Irreversible: it permanently removes enzyme, so adding more substrate cannot restore the rate."
     ],
     "why": "The inhibitor depresses rate at low substrate but has no effect at saturating substrate, so high substrate outcompetes it and Vmax is unchanged—the signature of competitive inhibition. The noncompetitive option predicts a lower Vmax even at saturating substrate.",
     "n": 19,
     "options": [
      "Noncompetitive: it lowers Vmax without changing the substrate concentration needed for half-maximal rate.",
      "Uncompetitive: it binds only the enzyme–substrate complex and lowers both Km and Vmax.",
      "Irreversible: it permanently removes enzyme, so adding more substrate cannot restore the rate.",
      "Competitive: it raises the substrate concentration needed for half-maximal rate but does not change Vmax."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Membrane transport",
     "stem": "Ouabain blocks the Na+/K+ ATPase in a resting animal cell. Assuming the membrane remains intact and other transporters continue, what is the most direct short-term change in ion distribution?",
     "correct": "Na+ accumulates inside and K+ decreases inside, because the pump normally exports three Na+ and imports two K+.",
     "distractors": [
      "Na+ decreases inside and K+ accumulates inside, because the blocked pump runs in reverse.",
      "Na+ and K+ both accumulate inside because all active transport stops.",
      "Na+ and K+ become equal on both sides at once because diffusion stops."
     ],
     "why": "With the pump blocked, Na+ that leaks in is no longer exported and K+ that leaks out is no longer imported, so intracellular Na+ rises and K+ falls. The both-accumulate option ignores continued K+ leak and the pump's normal direction.",
     "n": 20,
     "options": [
      "Na+ accumulates inside and K+ decreases inside, because the pump normally exports three Na+ and imports two K+.",
      "Na+ and K+ become equal on both sides at once because diffusion stops.",
      "Na+ decreases inside and K+ accumulates inside, because the blocked pump runs in reverse.",
      "Na+ and K+ both accumulate inside because all active transport stops."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Protein targeting",
     "stem": "A mutation deletes the N-terminal signal sequence from a protein that normally functions inside lysosomes. The rest of the coding sequence is normal. Where is the protein most likely to end up?",
     "correct": "In the cytosol, because it cannot be recognized by the signal-recognition particle and enter the rough ER.",
     "distractors": [
      "Inside the lysosome, because lysosomal proteins are sorted by their folded shape.",
      "In the mitochondrial matrix, because N-terminal sequences target mitochondria.",
      "Outside the cell, because loss of the signal sequence sends proteins through the secretory pathway."
     ],
     "why": "A signal sequence is needed for cotranslational entry into the rough ER, the first step in reaching lysosomes; without it the protein remains in the cytosol. The inside-the-lysosome option assumes sorting can occur without ER entry.",
     "n": 21,
     "options": [
      "In the mitochondrial matrix, because N-terminal sequences target mitochondria.",
      "Inside the lysosome, because lysosomal proteins are sorted by their folded shape.",
      "Outside the cell, because loss of the signal sequence sends proteins through the secretory pathway.",
      "In the cytosol, because it cannot be recognized by the signal-recognition particle and enter the rough ER."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Cell cycle checkpoints",
     "stem": "A cell line has a mutation that eliminates p53 function. The cells are exposed to radiation that breaks DNA. What is the most likely consequence?",
     "correct": "Cells continue through G1 into S phase and replicate damaged DNA, increasing mutations in daughter cells.",
     "distractors": [
      "Cells arrest indefinitely in G1 until the DNA breaks are repaired.",
      "Cells repair all breaks before S phase because other checkpoints take over.",
      "Cells skip S phase and enter mitosis with unreplicated DNA."
     ],
     "why": "p53 normally arrests the cycle at G1/S after DNA damage; without it, cells replicate damaged DNA and pass mutations to daughter cells. The arrest option assumes the checkpoint still works.",
     "n": 22,
     "options": [
      "Cells continue through G1 into S phase and replicate damaged DNA, increasing mutations in daughter cells.",
      "Cells skip S phase and enter mitosis with unreplicated DNA.",
      "Cells arrest indefinitely in G1 until the DNA breaks are repaired.",
      "Cells repair all breaks before S phase because other checkpoints take over."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis — Crossing Over",
     "stem": "In a germ cell, one homolog carries alleles A and B and the other carries a and b. A single crossover occurs between the A and B loci, involving one chromatid from each homolog. After meiosis, how many of the four chromatids carry a recombinant allele combination (Ab or aB)?",
     "correct": "Exactly two of the four chromatids",
     "distractors": [
      "Exactly one of the four chromatids",
      "All four of the chromatids",
      "None of the four chromatids"
     ],
     "why": "A crossover exchanges segments between one nonsister chromatid pair, so only those two of the four chromatids become recombinant; the other two remain parental. Thinking all four participate ignores that a crossover involves only one chromatid per homolog.",
     "n": 23,
     "options": [
      "Exactly one of the four chromatids",
      "Exactly two of the four chromatids",
      "None of the four chromatids",
      "All four of the chromatids"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Mendelian Probability — Autosomal Recessive",
     "stem": "A woman with an autosomal recessive condition has the genotype aa. Her partner has no symptoms but is a known carrier, Aa. Assuming normal Mendelian inheritance and no new mutations, what is the probability that their next child will have the condition?",
     "correct": "1/2",
     "distractors": [
      "1/4",
      "3/4",
      "0"
     ],
     "why": "The affected parent always contributes a, and the carrier parent contributes a half the time, so aa occurs in 1/2 of conceptions. The 1/4 answer wrongly treats this as a carrier-by-carrier cross.",
     "n": 24,
     "options": [
      "3/4",
      "0",
      "1/4",
      "1/2"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Linkage — Complete Linkage",
     "stem": "In a plant, genes A and B are so close on the same chromosome that no crossing over occurs between them. A plant with genotype AB/ab is crossed with an ab/ab plant. What fraction of offspring are expected to be aabb?",
     "correct": "1/2",
     "distractors": [
      "1/4",
      "0",
      "1/16"
     ],
     "why": "With complete linkage, the AB/ab parent makes only AB and ab gametes, half each, so half the offspring are aabb. Choosing 1/4 assumes the genes assort independently.",
     "n": 25,
     "options": [
      "0",
      "1/16",
      "1/4",
      "1/2"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Gene Duplication",
     "stem": "Two genes in the same plant species have very similar DNA sequences and encode similar enzymes, but one is expressed only in roots and the other only in leaves. Which explanation best accounts for these observations?",
     "correct": "An ancestral gene was duplicated, and the copies accumulated changes in regulatory regions.",
     "distractors": [
      "The two genes are alleles of one locus produced by a single base substitution.",
      "The two genes are the same gene read in two different reading frames.",
      "The two genes were created by joining an intron to an exon."
     ],
     "why": "Similar coding sequences with distinct expression patterns are best explained by gene duplication followed by divergence in regulatory DNA. Calling them alleles of one locus ignores that they are separate genes with different expression patterns.",
     "n": 26,
     "options": [
      "The two genes are the same gene read in two different reading frames.",
      "An ancestral gene was duplicated, and the copies accumulated changes in regulatory regions.",
      "The two genes were created by joining an intron to an exon.",
      "The two genes are alleles of one locus produced by a single base substitution."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "RNA Processing — 5′ Cap",
     "stem": "A eukaryotic gene has a normal promoter and coding sequence, and its mRNA is transcribed normally, but a mutation prevents addition of the 5′ cap. Which outcome is most likely?",
     "correct": "The mRNA is unstable and is translated poorly.",
     "distractors": [
      "Transcription fails to initiate at the promoter.",
      "Introns are not removed from the pre-mRNA.",
      "RNA polymerase fails to terminate transcription."
     ],
     "why": "The 5′ cap protects mRNA from degradation and helps ribosomes initiate translation; without it, the transcript is unstable and inefficiently translated. The initiation distractor confuses a post-transcriptional modification with promoter function.",
     "n": 27,
     "options": [
      "The mRNA is unstable and is translated poorly.",
      "RNA polymerase fails to terminate transcription.",
      "Introns are not removed from the pre-mRNA.",
      "Transcription fails to initiate at the promoter."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Cell Cycle — Cyclin Degradation",
     "stem": "A cultured cell expresses a mutant cyclin B that cannot be tagged with ubiquitin and therefore is not degraded. Cyclin B–CDK1 activity stays high after the cell enters mitosis. What is the most likely consequence?",
     "correct": "The cell arrests in mitosis and cannot exit to G1.",
     "distractors": [
      "The cell arrests in G1 before DNA replication.",
      "The cell completes cytokinesis without separating chromosomes.",
      "The cell repeats S phase and becomes tetraploid."
     ],
     "why": "Degradation of cyclin B is required for CDK1 inactivation and mitotic exit; a nondegradable cyclin keeps the cell in mitosis. The G1 arrest option wrongly places cyclin B control at the restriction point.",
     "n": 28,
     "options": [
      "The cell completes cytokinesis without separating chromosomes.",
      "The cell repeats S phase and becomes tetraploid.",
      "The cell arrests in G1 before DNA replication.",
      "The cell arrests in mitosis and cannot exit to G1."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Translation Initiation — Shine–Dalgarno Sequence",
     "stem": "In E. coli, a mutation changes the Shine–Dalgarno sequence upstream of a gene's AUG start codon, while the coding sequence and promoter remain normal. What is the most likely effect?",
     "correct": "Ribosomes bind the mRNA less efficiently, so translation decreases.",
     "distractors": [
      "RNA polymerase transcribes the gene less efficiently.",
      "The mRNA is spliced incorrectly at the start codon.",
      "The AUG is translated as a different amino acid."
     ],
     "why": "The Shine–Dalgarno sequence pairs with the ribosome's small subunit to position it at the start codon; disrupting it lowers translation initiation. The transcription distractor wrongly treats a ribosome-binding site as a promoter element.",
     "n": 29,
     "options": [
      "The AUG is translated as a different amino acid.",
      "The mRNA is spliced incorrectly at the start codon.",
      "RNA polymerase transcribes the gene less efficiently.",
      "Ribosomes bind the mRNA less efficiently, so translation decreases."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Transcription — Template Strand",
     "stem": "A template strand of DNA reads 3′-GCTA-5′. During transcription, RNA polymerase moves along this template and synthesizes mRNA in the 5′→3′ direction. Which mRNA sequence is produced, written 5′→3′?",
     "correct": "5′-CGAU-3′",
     "distractors": [
      "5′-GCUA-3′",
      "5′-UAGC-3′",
      "5′-CGAT-3′"
     ],
     "why": "RNA polymerase adds RNA nucleotides complementary to the template and antiparallel to it, producing 5′-CGAU-3′. Choosing 5′-GCUA-3′ copies the template instead of complementing it, and CGAT keeps DNA’s thymine in RNA.",
     "n": 30,
     "options": [
      "5′-CGAU-3′",
      "5′-CGAT-3′",
      "5′-GCUA-3′",
      "5′-UAGC-3′"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Protein Folding — Chaperones",
     "stem": "A cell makes a normal polypeptide with the correct amino acid sequence, but a mutation eliminates a chaperone protein that normally assists its folding. Which outcome is most likely?",
     "correct": "The polypeptide fails to reach its proper shape and may be nonfunctional.",
     "distractors": [
      "The mRNA is translated into the wrong amino acid sequence.",
      "Transcription of the gene stops before the coding region.",
      "The polypeptide is synthesized without peptide bonds."
     ],
     "why": "Chaperones help polypeptides fold correctly without changing their amino acid sequence; without them, the protein may misfold and lose function. The wrong-sequence option confuses folding with translation.",
     "n": 31,
     "options": [
      "The mRNA is translated into the wrong amino acid sequence.",
      "The polypeptide fails to reach its proper shape and may be nonfunctional.",
      "Transcription of the gene stops before the coding region.",
      "The polypeptide is synthesized without peptide bonds."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Translation — Polyribosomes",
     "stem": "An mRNA molecule is being translated by five ribosomes at once. Which statement about the resulting polypeptides is correct?",
     "correct": "Each ribosome produces a separate polypeptide with the same amino acid sequence.",
     "distractors": [
      "The ribosomes join their polypeptides into one long protein.",
      "Each ribosome translates the mRNA in a different reading frame.",
      "Only the ribosome nearest the 5′ end completes a polypeptide."
     ],
     "why": "Ribosomes on one mRNA translate independently in the same reading frame, so each makes a separate copy of the same polypeptide. The joining option wrongly treats a polysome as producing one composite protein.",
     "n": 32,
     "options": [
      "Each ribosome translates the mRNA in a different reading frame.",
      "Each ribosome produces a separate polypeptide with the same amino acid sequence.",
      "Only the ribosome nearest the 5′ end completes a polypeptide.",
      "The ribosomes join their polypeptides into one long protein."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Reverse Transcription",
     "stem": "A retrovirus enters a host cell and uses reverse transcriptase to copy its RNA genome. Which molecule is synthesized first?",
     "correct": "A DNA strand complementary to the viral RNA",
     "distractors": [
      "A new RNA strand complementary to the viral RNA",
      "A protein using the viral RNA as a template",
      "A DNA strand identical in sequence to the viral RNA"
     ],
     "why": "Reverse transcriptase copies RNA into complementary DNA, so the first nucleic acid product is DNA complementary to the viral genome. The RNA-copy option describes RNA replication rather than reverse transcription.",
     "n": 33,
     "options": [
      "A new RNA strand complementary to the viral RNA",
      "A DNA strand identical in sequence to the viral RNA",
      "A DNA strand complementary to the viral RNA",
      "A protein using the viral RNA as a template"
     ],
     "answer": "C"
    }
   ]
  },
  {
   "set": 9,
   "generated": "2026-12-30",
   "questions": [
    {
     "course": "AP Biology",
     "unit": "Polyploid crosses",
     "stem": "A tetraploid plant has 4n = 48. It is crossed with a diploid relative whose somatic cells have 2n = 24. Assuming normal meiosis and fertilization, how many chromosomes will each offspring have?",
     "correct": "36 chromosomes",
     "distractors": [
      "24 chromosomes",
      "48 chromosomes",
      "72 chromosomes"
     ],
     "why": "Tetraploid gametes carry 24 chromosomes and diploid gametes carry 12, so fertilization gives 36. The 48 distractor forgets to halve one parent's contribution, and 72 adds the somatic chromosome numbers instead of the gamete numbers.",
     "n": 1,
     "options": [
      "24 chromosomes",
      "72 chromosomes",
      "36 chromosomes",
      "48 chromosomes"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked inheritance",
     "stem": "A woman with an X-linked recessive disorder has genotype X^cX^c. Her partner is unaffected and has genotype X^CY. They plan to have children. What fraction of all their children are expected to be affected by the disorder?",
     "correct": "1/2: all sons are affected and no daughters are affected.",
     "distractors": [
      "1/4: only sons can be affected, and half of sons are expected to inherit the allele.",
      "All children: the mother passes an affected X chromosome to every child.",
      "No children: the father's normal X chromosome protects every child."
     ],
     "why": "The mother gives only X^c; sons get Y from the father and are affected, while daughters get X^C from the father and are carriers. The 1/4 distractor treats the mother as heterozygous, and the all-children distractor ignores the father's X chromosome going to daughters.",
     "n": 2,
     "options": [
      "No children: the father's normal X chromosome protects every child.",
      "All children: the mother passes an affected X chromosome to every child.",
      "1/4: only sons can be affected, and half of sons are expected to inherit the allele.",
      "1/2: all sons are affected and no daughters are affected."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Semiconservative replication",
     "stem": "E. coli cells grown for many generations in medium with 15N are transferred to medium with 14N and allowed to complete exactly two rounds of DNA replication. DNA is then analyzed by density-gradient centrifugation. What fraction of the DNA molecules is expected to be hybrid, containing both 15N and 14N?",
     "correct": "One-half of the DNA molecules",
     "distractors": [
      "One-quarter of the DNA molecules",
      "Three-quarters of the DNA molecules",
      "Every DNA molecule"
     ],
     "why": "Semiconservative replication makes all molecules hybrid after one round; after the second round, half remain hybrid and half are light. The one-quarter distractor assumes hybrid density is diluted every round, and every-molecule describes only the first round.",
     "n": 3,
     "options": [
      "Three-quarters of the DNA molecules",
      "One-quarter of the DNA molecules",
      "Every DNA molecule",
      "One-half of the DNA molecules"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Base composition",
     "stem": "A double-stranded DNA segment has 22% adenine. Assuming standard complementary base pairing, what percentage of the bases in this segment is guanine?",
     "correct": "28%",
     "distractors": [
      "22%",
      "44%",
      "56%"
     ],
     "why": "A pairs with T, so A + T = 44%, leaving 56% for G + C; because G and C are equal, G = 28%. The 44% distractor stops after calculating the A + T share, and 22% assumes G equals A.",
     "n": 4,
     "options": [
      "44%",
      "56%",
      "28%",
      "22%"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Frameshift mutations",
     "stem": "A mutation deletes exactly three consecutive nucleotides from the middle of a coding exon in a eukaryotic gene. The rest of the coding sequence and all splice sites are normal. What is the most likely effect on the encoded protein?",
     "correct": "One amino acid is missing, and the reading frame of the rest of the protein is unchanged.",
     "distractors": [
      "A frameshift begins at the deletion, changing every amino acid after that point.",
      "A premature stop codon is created immediately, producing only a short polypeptide.",
      "The protein is unchanged because the deleted bases are in an exon and are spliced out."
     ],
     "why": "Codons are read in triplets, so deleting three bases removes one codon and preserves the downstream reading frame. The frameshift distractor treats every deletion as a frameshift, while the splicing distractor confuses exons with introns.",
     "n": 5,
     "options": [
      "The protein is unchanged because the deleted bases are in an exon and are spliced out.",
      "A premature stop codon is created immediately, producing only a short polypeptide.",
      "A frameshift begins at the deletion, changing every amino acid after that point.",
      "One amino acid is missing, and the reading frame of the rest of the protein is unchanged."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Translation",
     "stem": "A laboratory drug binds to the large ribosomal subunit and blocks peptidyl transferase activity. Aminoacyl-tRNAs can still enter the A site and mRNA remains intact. Which step of translation is directly prevented?",
     "correct": "Formation of the peptide bond between the amino acid in the A site and the growing polypeptide chain.",
     "distractors": [
      "Recognition of the start codon by the small ribosomal subunit.",
      "Movement of the ribosome along the mRNA by one codon.",
      "Attachment of the correct amino acid to its tRNA by aminoacyl-tRNA synthetase."
     ],
     "why": "Peptidyl transferase catalyzes peptide bond formation between the A-site amino acid and the polypeptide in the P site. The translocation distractor confuses peptide bond formation with the next step, and the synthetase distractor occurs before the ribosome.",
     "n": 6,
     "options": [
      "Attachment of the correct amino acid to its tRNA by aminoacyl-tRNA synthetase.",
      "Formation of the peptide bond between the amino acid in the A site and the growing polypeptide chain.",
      "Recognition of the start codon by the small ribosomal subunit.",
      "Movement of the ribosome along the mRNA by one codon."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Water potential",
     "stem": "A plant cell has a solute potential of -0.6 MPa and a pressure potential of +0.2 MPa. It is placed in a solution with a water potential of -0.3 MPa. Assuming the cell wall and membrane are intact, which direction will water move initially?",
     "correct": "Into the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
     "distractors": [
      "Out of the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
      "Into the cell, because the cell's water potential is -0.8 MPa, lower than the solution's -0.3 MPa.",
      "No net movement, because the pressure potential and solute potential cancel each other."
     ],
     "why": "Cell water potential is -0.6 + 0.2 = -0.4 MPa; the solution is -0.3 MPa, so water moves down its potential gradient into the cell. The out-of-cell distractor reverses the gradient, and the -0.8 distractor subtracts pressure instead of adding it.",
     "n": 7,
     "options": [
      "Into the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
      "Out of the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
      "No net movement, because the pressure potential and solute potential cancel each other.",
      "Into the cell, because the cell's water potential is -0.8 MPa, lower than the solution's -0.3 MPa."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Oxidative phosphorylation",
     "stem": "A cell is treated with oligomycin, which blocks the ATP synthase in the inner mitochondrial membrane. Electron transport continues, and oxygen is still present. What is the most direct short-term effect on the mitochondrion?",
     "correct": "The proton gradient across the inner membrane increases and ATP synthesis by oxidative phosphorylation stops.",
     "distractors": [
      "The proton gradient collapses and electron transport stops immediately because no ATP is made.",
      "Glycolysis stops because ATP synthase is also required in the cytosol.",
      "NADH is no longer oxidized because the electron transport chain requires ATP synthase to pass electrons."
     ],
     "why": "Electron transport keeps pumping protons, but without ATP synthase protons cannot return through it, so the gradient builds and ATP synthesis stops. The collapse distractor reverses the coupling, and the NADH distractor incorrectly makes electron flow depend directly on ATP synthase.",
     "n": 8,
     "options": [
      "The proton gradient collapses and electron transport stops immediately because no ATP is made.",
      "NADH is no longer oxidized because the electron transport chain requires ATP synthase to pass electrons.",
      "The proton gradient across the inner membrane increases and ATP synthesis by oxidative phosphorylation stops.",
      "Glycolysis stops because ATP synthase is also required in the cytosol."
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Genetic drift",
     "stem": "A small laboratory population of 40 beetles has no mutation, migration, or selection at one locus. The frequency of allele A fluctuates from 0.50 to 0.30 and then to 0.70 over several generations. Which evolutionary process best explains these changes?",
     "correct": "Genetic drift, because random sampling of alleles in a small population causes chance changes in allele frequency.",
     "distractors": [
      "Natural selection, because allele A rises and falls with the environment.",
      "Gene flow, because alleles move between populations.",
      "Hardy-Weinberg equilibrium, because allele frequencies remain constant in a population."
     ],
     "why": "With no mutation, migration, or selection, random changes in a small population are due to genetic drift. The selection distractor ignores the stated absence of selection, and the Hardy-Weinberg distractor confuses the null expectation with the observed fluctuation.",
     "n": 9,
     "options": [
      "Genetic drift, because random sampling of alleles in a small population causes chance changes in allele frequency.",
      "Natural selection, because allele A rises and falls with the environment.",
      "Gene flow, because alleles move between populations.",
      "Hardy-Weinberg equilibrium, because allele frequencies remain constant in a population."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Signal transduction",
     "stem": "In a cell, a growth factor binds a receptor tyrosine kinase and activates Ras. A mutant Ras protein binds GTP but cannot hydrolyze it to GDP. What is the most likely consequence for the cell's signaling?",
     "correct": "Ras remains active and keeps stimulating the downstream growth-promoting pathway even without growth factor.",
     "distractors": [
      "Ras remains inactive because it cannot release GTP after receptor activation.",
      "The receptor cannot autophosphorylate because Ras must hydrolyze GTP first.",
      "The downstream pathway is blocked because Ras needs GTP hydrolysis to activate its target."
     ],
     "why": "Ras is active when GTP-bound and turns itself off by hydrolyzing GTP; a mutant that cannot hydrolyze GTP stays active. The blocked-pathway distractor confuses the GTP-bound active state with the GDP-bound inactive state.",
     "n": 10,
     "options": [
      "The receptor cannot autophosphorylate because Ras must hydrolyze GTP first.",
      "Ras remains active and keeps stimulating the downstream growth-promoting pathway even without growth factor.",
      "Ras remains inactive because it cannot release GTP after receptor activation.",
      "The downstream pathway is blocked because Ras needs GTP hydrolysis to activate its target."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis: crossover and allele segregation",
     "stem": "A germ cell is heterozygous at locus A (Aa). During prophase I, one crossover occurs between the A locus and the centromere, involving one chromatid from each homolog; no other crossovers occur. When meiosis I finishes, which statement best describes the two daughter cells?",
     "correct": "Both daughter cells contain one A chromatid and one a chromatid.",
     "distractors": [
      "One daughter cell contains two A chromatids and the other contains two a chromatids.",
      "One daughter cell contains one A and one a chromatid, while the other contains two A chromatids.",
      "Both daughter cells contain only recombinant chromatids, so each is homozygous at locus A."
     ],
     "why": "The crossover leaves each homolog carrying one A and one a chromatid; homolog separation in meiosis I therefore puts one mixed dyad in each daughter. The first distractor wrongly assumes meiosis I always yields daughters carrying a single allele.",
     "n": 11,
     "options": [
      "One daughter cell contains one A and one a chromatid, while the other contains two A chromatids.",
      "Both daughter cells contain one A chromatid and one a chromatid.",
      "One daughter cell contains two A chromatids and the other contains two a chromatids.",
      "Both daughter cells contain only recombinant chromatids, so each is homozygous at locus A."
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Y-linked inheritance",
     "stem": "A man with a rare Y-linked condition has a daughter and a son. The daughter later has a son with an unaffected man. What is the probability that the daughter's son has the condition?",
     "correct": "0",
     "distractors": [
      "1/2",
      "1/4",
      "1"
     ],
     "why": "The allele is on the Y chromosome, so the daughter has no copy to transmit. The misconception is that a grandfather's Y-linked allele can pass through a daughter or behave like an autosomal allele.",
     "n": 12,
     "options": [
      "1",
      "1/2",
      "1/4",
      "0"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Incomplete dominance",
     "stem": "In snapdragons, flower color shows incomplete dominance: RR is red, rr is white, and Rr is pink. Two pink plants are crossed, and 200 offspring are produced. How many of the offspring are expected to be pink?",
     "correct": "100 offspring",
     "distractors": [
      "50 offspring",
      "150 offspring",
      "200 offspring"
     ],
     "why": "Rr × Rr gives 1 RR : 2 Rr : 1 rr, so half are pink. The misconception is either blending inheritance (all pink) or treating pink as dominant (three-fourths pink).",
     "n": 13,
     "options": [
      "200 offspring",
      "50 offspring",
      "100 offspring",
      "150 offspring"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Allopolyploidy",
     "stem": "Species A has 2n = 14 and species B has 2n = 18. A hybrid formed from one gamete of each species is sterile. After chromosome doubling, a fertile allopolyploid is produced. How many chromosomes are in each somatic cell of the allopolyploid?",
     "correct": "32 chromosomes",
     "distractors": [
      "16 chromosomes",
      "28 chromosomes",
      "36 chromosomes"
     ],
     "why": "The gametes contribute 7 and 9 chromosomes, making a 16-chromosome hybrid; doubling gives 32. The misconception is to forget that gametes are haploid or to double only one parent's set.",
     "n": 14,
     "options": [
      "28 chromosomes",
      "32 chromosomes",
      "16 chromosomes",
      "36 chromosomes"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Plant alternation of generations",
     "stem": "A fern sporophyte has 2n = 32 chromosomes. It produces spores by meiosis. Each spore grows into a gametophyte that produces gametes by mitosis. Which chromosome numbers are correct for a spore, a gamete, and the zygote formed after fertilization?",
     "correct": "Spore 16, gamete 16, zygote 32",
     "distractors": [
      "Spore 16, gamete 8, zygote 16",
      "Spore 32, gamete 16, zygote 32",
      "Spore 8, gamete 8, zygote 16"
     ],
     "why": "Meiosis makes haploid spores (16), and gametes are made by mitosis so they are also 16; fertilization restores 32. The misconception is that plant gametes are made directly by meiosis.",
     "n": 15,
     "options": [
      "Spore 16, gamete 16, zygote 32",
      "Spore 16, gamete 8, zygote 16",
      "Spore 32, gamete 16, zygote 32",
      "Spore 8, gamete 8, zygote 16"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Gene flow",
     "stem": "A lake population of 900 fish has allele A frequency 0.30. A nearby stream population has allele A frequency 0.70. Exactly 100 stream fish migrate into the lake and join the breeding population. Assuming equal reproductive success and no other changes, what is the allele A frequency in the lake population after migration?",
     "correct": "0.34",
     "distractors": [
      "0.50",
      "0.30",
      "0.38"
     ],
     "why": "The new frequency is (900 × 0.30 + 100 × 0.70)/1000 = 0.34. The misconception is to average the two frequencies equally or to ignore the added population size.",
     "n": 16,
     "options": [
      "0.50",
      "0.34",
      "0.30",
      "0.38"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked Hardy–Weinberg",
     "stem": "In a population at Hardy–Weinberg equilibrium, an X-linked recessive condition affects 1 in 50 males. What percentage of females in the population is expected to be carriers?",
     "correct": "About 3.9%",
     "distractors": [
      "About 2.0%",
      "About 0.04%",
      "About 1.0%"
     ],
     "why": "Male incidence gives q = 0.02, so female carrier frequency is 2pq = 2(0.98)(0.02) ≈ 0.039. The misconception is to set carrier frequency equal to q or to q².",
     "n": 17,
     "options": [
      "About 0.04%",
      "About 2.0%",
      "About 1.0%",
      "About 3.9%"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Linked genes",
     "stem": "In a plant, genes A and B are 20 map units apart on the same chromosome. A plant with genotype AB/ab (alleles A and B in coupling) self-fertilizes. What fraction of the offspring is expected to be aabb?",
     "correct": "0.16",
     "distractors": [
      "0.25",
      "0.40",
      "0.01"
     ],
     "why": "The ab gamete frequency is (1 − 0.20)/2 = 0.40, so aabb requires two ab gametes: 0.40² = 0.16. The misconception is to treat linked genes as independent (1/4) or to forget to square the gamete frequency.",
     "n": 18,
     "options": [
      "0.25",
      "0.16",
      "0.01",
      "0.40"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Bacterial transformation",
     "stem": "Heat-killed virulent pneumococci are mixed with live nonvirulent pneumococci. Some live cells become virulent. When DNase is added to the mixture before incubation, no virulent live cells appear. Which conclusion is best supported?",
     "correct": "DNA from the killed cells transformed the live cells.",
     "distractors": [
      "Protein from the killed cells transformed the live cells.",
      "The live cells became virulent through heat-induced mutation.",
      "The live cells became virulent by conjugation with killed cells."
     ],
     "why": "DNase destroys DNA and prevents the change, so DNA is the transforming material. The misconception is that protein carries the information or that heat itself causes the new virulence.",
     "n": 19,
     "options": [
      "DNA from the killed cells transformed the live cells.",
      "The live cells became virulent by conjugation with killed cells.",
      "Protein from the killed cells transformed the live cells.",
      "The live cells became virulent through heat-induced mutation."
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked carrier probability",
     "stem": "A woman has a brother with an X-linked recessive disorder. Their parents both have normal phenotypes. What is the probability that the woman is a carrier of the disorder?",
     "correct": "1/2",
     "distractors": [
      "2/3",
      "1/4",
      "1"
     ],
     "why": "The affected brother inherited the mutant X from their carrier mother; the father is normal, so the daughter has a 1/2 chance of inheriting that X. The misconception is to apply the autosomal recessive sibling rule of 2/3.",
     "n": 20,
     "options": [
      "1/4",
      "2/3",
      "1",
      "1/2"
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Oogenesis",
     "stem": "A human primary oocyte from a woman heterozygous for an autosomal gene (Aa) completes meiosis and produces a functional ovum. How many functional ova result from this one primary oocyte, and what is the probability that the ovum carries allele A?",
     "correct": "One ovum; probability 1/2",
     "distractors": [
      "Four ova; probability 1/2",
      "One ovum; probability 1/4",
      "Two ova; probability 1/2"
     ],
     "why": "Oogenesis produces one functional ovum plus polar bodies, and segregation of Aa gives a 1/2 chance for A. The misconception is that meiosis always yields four functional gametes, as in spermatogenesis.",
     "n": 21,
     "options": [
      "Four ova; probability 1/2",
      "One ovum; probability 1/4",
      "One ovum; probability 1/2",
      "Two ova; probability 1/2"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Oncogene activation",
     "stem": "A leukemia cell carries a reciprocal translocation that fuses the BCR gene to the ABL gene, producing a fusion protein with constant kinase activity. Which outcome best explains why this cell divides more than normal cells?",
     "correct": "A proto-oncogene has become an oncogene that signals cell division without normal controls.",
     "distractors": [
      "A tumor-suppressor gene has been lost, so cell division is unchecked.",
      "The translocation removes the promoter, so the gene is not expressed.",
      "The fusion protein increases DNA repair and prevents cell death."
     ],
     "why": "ABL is a proto-oncogene; the BCR-ABL fusion is constitutively active and drives division. The misconception is that cancer-causing translocations always remove a tumor-suppressor function.",
     "n": 22,
     "options": [
      "A tumor-suppressor gene has been lost, so cell division is unchecked.",
      "The translocation removes the promoter, so the gene is not expressed.",
      "The fusion protein increases DNA repair and prevents cell death.",
      "A proto-oncogene has become an oncogene that signals cell division without normal controls."
     ],
     "answer": "D"
    },
    {
     "course": "AP Biology",
     "unit": "Mendelian probability",
     "stem": "A person with an autosomal dominant condition is heterozygous (Aa) and has complete penetrance. Their partner is unaffected (aa). They plan to have two children. What is the probability that both children are unaffected?",
     "correct": "1/4",
     "distractors": [
      "1/2",
      "3/4",
      "1/16"
     ],
     "why": "Each child has a 1/2 chance of inheriting aa from Aa × aa, so two unaffected children give (1/2)(1/2) = 1/4. The 1/2 distractor uses only one child's probability.",
     "n": 23,
     "options": [
      "1/4",
      "3/4",
      "1/16",
      "1/2"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Codominance",
     "stem": "In humans, the MN blood group has two codominant alleles, M and N; genotypes MM, MN, and NN give M, MN, and N phenotypes. Two MN parents have three children. Assuming independent births, what is the probability that all three children have the MN phenotype?",
     "correct": "1/8",
     "distractors": [
      "1/2",
      "1/4",
      "3/8"
     ],
     "why": "Each child of MN × MN has a 1/2 chance of being MN, so three in a row give (1/2)^3 = 1/8. The 3/8 distractor is the probability of exactly one MN child, not all three.",
     "n": 24,
     "options": [
      "1/8",
      "1/2",
      "1/4",
      "3/8"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Dihybrid testcross",
     "stem": "In pea plants, round (R) is dominant to wrinkled (r), and yellow (Y) is dominant to green (y). The two genes assort independently. A plant with genotype RrYy is crossed with a plant with genotype rryy. What fraction of the offspring is expected to be round and yellow?",
     "correct": "1/4",
     "distractors": [
      "9/16",
      "1/2",
      "3/4"
     ],
     "why": "RrYy makes four gamete types equally; only RY combined with ry gives RrYy, or round yellow, so the fraction is 1/4. The 9/16 distractor comes from RrYy × RrYy, not a testcross.",
     "n": 25,
     "options": [
      "3/4",
      "1/4",
      "9/16",
      "1/2"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "X-linked inheritance",
     "stem": "A woman is a carrier of an X-linked recessive condition (X^C X^c). Her partner has the condition (X^c Y). What fraction of their daughters is expected to be affected?",
     "correct": "1/2",
     "distractors": [
      "0",
      "1/4",
      "3/4"
     ],
     "why": "Every daughter gets X^c from her affected father, and half get X^c from the mother, producing X^c X^c in half of daughters. The 0 distractor incorrectly assumes daughters cannot be affected by an X-linked recessive allele.",
     "n": 26,
     "options": [
      "1/4",
      "3/4",
      "1/2",
      "0"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "PCR",
     "stem": "A PCR reaction begins with one double-stranded DNA molecule. The program runs three complete cycles of denaturation, annealing, and extension, and every product is amplified in each later cycle. How many double-stranded DNA molecules are present after the third cycle?",
     "correct": "8",
     "distractors": [
      "4",
      "6",
      "16"
     ],
     "why": "Each PCR cycle doubles the number of double-stranded molecules, so three cycles give 2^3 = 8. The 6 distractor treats amplification as linear addition rather than exponential doubling.",
     "n": 27,
     "options": [
      "6",
      "8",
      "16",
      "4"
     ],
     "answer": "B"
    },
    {
     "course": "AP Biology",
     "unit": "Translation",
     "stem": "An mRNA has a 5′ cap and a coding region with 90 nucleotides between the start codon and the stop codon, including the start codon but excluding the stop codon. How many amino acids are specified by this coding region?",
     "correct": "30",
     "distractors": [
      "29",
      "31",
      "90"
     ],
     "why": "Ninety nucleotides form 90/3 = 30 codons, and the start codon does code for methionine, so 30 amino acids are specified. The 29 distractor subtracts the start codon even though it is translated.",
     "n": 28,
     "options": [
      "30",
      "31",
      "90",
      "29"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "DNA structure",
     "stem": "A double-stranded DNA molecule contains 1000 base pairs. Exactly 30% of the bases are adenine. Assuming standard complementary base pairing, how many hydrogen bonds hold the two strands together?",
     "correct": "2400",
     "distractors": [
      "3000",
      "2000",
      "1200"
     ],
     "why": "Of 2000 bases, 600 are A and 600 are T, leaving 400 G and 400 C; thus 600 AT pairs (2 H bonds each) and 400 GC pairs (3 each) give 1200 + 1200 = 2400. The 3000 distractor wrongly treats every pair as GC.",
     "n": 29,
     "options": [
      "2400",
      "3000",
      "2000",
      "1200"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Gel electrophoresis",
     "stem": "A DNA sample is cut with a restriction enzyme, producing fragments of 4.0 kb, 2.5 kb, and 1.5 kb. The fragments are loaded into one lane and separated by gel electrophoresis. Assuming normal gel behavior, which fragment will migrate farthest from the well?",
     "correct": "1.5 kb fragment",
     "distractors": [
      "4.0 kb fragment",
      "2.5 kb fragment",
      "All three will remain in one band"
     ],
     "why": "Smaller DNA fragments move more easily through the gel matrix, so the 1.5 kb fragment travels farthest. The 4.0 kb distractor reverses the size–migration relationship.",
     "n": 30,
     "options": [
      "2.5 kb fragment",
      "4.0 kb fragment",
      "1.5 kb fragment",
      "All three will remain in one band"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Chi-square genetics",
     "stem": "A monohybrid cross is expected to produce a 3:1 phenotypic ratio. In a sample of 400 offspring, 280 show the dominant phenotype and 120 show the recessive phenotype. Using expected numbers of 300 dominant and 100 recessive, what is the chi-square value for these data?",
     "correct": "5.33",
     "distractors": [
      "1.33",
      "4.00",
      "2.67"
     ],
     "why": "Chi-square is (280−300)^2/300 + (120−100)^2/100 = 1.33 + 4.00 = 5.33. The 1.33 distractor includes only the dominant-phenotype term and omits the recessive term.",
     "n": 31,
     "options": [
      "5.33",
      "1.33",
      "2.67",
      "4.00"
     ],
     "answer": "A"
    },
    {
     "course": "AP Biology",
     "unit": "Meiosis",
     "stem": "A human oogonium has 46 chromosomes. After DNA replication and before meiosis I begins, how many sister chromatids are present in the primary oocyte?",
     "correct": "92",
     "distractors": [
      "46",
      "23",
      "184"
     ],
     "why": "Replication converts each of the 46 chromosomes into two sister chromatids, giving 92 chromatids while the chromosome count stays 46. The 46 distractor confuses chromosome number with chromatid number.",
     "n": 32,
     "options": [
      "46",
      "184",
      "92",
      "23"
     ],
     "answer": "C"
    },
    {
     "course": "AP Biology",
     "unit": "Pedigree probability",
     "stem": "A healthy woman has two parents who are both carriers of an autosomal recessive condition. Her partner is a known carrier of the same condition. What is the probability that their first child is affected?",
     "correct": "1/6",
     "distractors": [
      "1/4",
      "1/8",
      "2/3"
     ],
     "why": "Among healthy children of two carriers, the woman has a 2/3 chance of being a carrier; if she is, carrier × carrier gives a 1/4 chance of an affected child, so (2/3)(1/4) = 1/6. The 1/4 distractor ignores her 2/3 carrier probability.",
     "n": 33,
     "options": [
      "1/8",
      "1/4",
      "2/3",
      "1/6"
     ],
     "answer": "D"
    }
   ]
  }
 ],
 "questions": [
  {
   "course": "AP Biology",
   "unit": "Polyploid crosses",
   "stem": "A tetraploid plant has 4n = 48. It is crossed with a diploid relative whose somatic cells have 2n = 24. Assuming normal meiosis and fertilization, how many chromosomes will each offspring have?",
   "correct": "36 chromosomes",
   "distractors": [
    "24 chromosomes",
    "48 chromosomes",
    "72 chromosomes"
   ],
   "why": "Tetraploid gametes carry 24 chromosomes and diploid gametes carry 12, so fertilization gives 36. The 48 distractor forgets to halve one parent's contribution, and 72 adds the somatic chromosome numbers instead of the gamete numbers.",
   "n": 1,
   "options": [
    "24 chromosomes",
    "72 chromosomes",
    "36 chromosomes",
    "48 chromosomes"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "X-linked inheritance",
   "stem": "A woman with an X-linked recessive disorder has genotype X^cX^c. Her partner is unaffected and has genotype X^CY. They plan to have children. What fraction of all their children are expected to be affected by the disorder?",
   "correct": "1/2: all sons are affected and no daughters are affected.",
   "distractors": [
    "1/4: only sons can be affected, and half of sons are expected to inherit the allele.",
    "All children: the mother passes an affected X chromosome to every child.",
    "No children: the father's normal X chromosome protects every child."
   ],
   "why": "The mother gives only X^c; sons get Y from the father and are affected, while daughters get X^C from the father and are carriers. The 1/4 distractor treats the mother as heterozygous, and the all-children distractor ignores the father's X chromosome going to daughters.",
   "n": 2,
   "options": [
    "No children: the father's normal X chromosome protects every child.",
    "All children: the mother passes an affected X chromosome to every child.",
    "1/4: only sons can be affected, and half of sons are expected to inherit the allele.",
    "1/2: all sons are affected and no daughters are affected."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Semiconservative replication",
   "stem": "E. coli cells grown for many generations in medium with 15N are transferred to medium with 14N and allowed to complete exactly two rounds of DNA replication. DNA is then analyzed by density-gradient centrifugation. What fraction of the DNA molecules is expected to be hybrid, containing both 15N and 14N?",
   "correct": "One-half of the DNA molecules",
   "distractors": [
    "One-quarter of the DNA molecules",
    "Three-quarters of the DNA molecules",
    "Every DNA molecule"
   ],
   "why": "Semiconservative replication makes all molecules hybrid after one round; after the second round, half remain hybrid and half are light. The one-quarter distractor assumes hybrid density is diluted every round, and every-molecule describes only the first round.",
   "n": 3,
   "options": [
    "Three-quarters of the DNA molecules",
    "One-quarter of the DNA molecules",
    "Every DNA molecule",
    "One-half of the DNA molecules"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Base composition",
   "stem": "A double-stranded DNA segment has 22% adenine. Assuming standard complementary base pairing, what percentage of the bases in this segment is guanine?",
   "correct": "28%",
   "distractors": [
    "22%",
    "44%",
    "56%"
   ],
   "why": "A pairs with T, so A + T = 44%, leaving 56% for G + C; because G and C are equal, G = 28%. The 44% distractor stops after calculating the A + T share, and 22% assumes G equals A.",
   "n": 4,
   "options": [
    "44%",
    "56%",
    "28%",
    "22%"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Frameshift mutations",
   "stem": "A mutation deletes exactly three consecutive nucleotides from the middle of a coding exon in a eukaryotic gene. The rest of the coding sequence and all splice sites are normal. What is the most likely effect on the encoded protein?",
   "correct": "One amino acid is missing, and the reading frame of the rest of the protein is unchanged.",
   "distractors": [
    "A frameshift begins at the deletion, changing every amino acid after that point.",
    "A premature stop codon is created immediately, producing only a short polypeptide.",
    "The protein is unchanged because the deleted bases are in an exon and are spliced out."
   ],
   "why": "Codons are read in triplets, so deleting three bases removes one codon and preserves the downstream reading frame. The frameshift distractor treats every deletion as a frameshift, while the splicing distractor confuses exons with introns.",
   "n": 5,
   "options": [
    "The protein is unchanged because the deleted bases are in an exon and are spliced out.",
    "A premature stop codon is created immediately, producing only a short polypeptide.",
    "A frameshift begins at the deletion, changing every amino acid after that point.",
    "One amino acid is missing, and the reading frame of the rest of the protein is unchanged."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Translation",
   "stem": "A laboratory drug binds to the large ribosomal subunit and blocks peptidyl transferase activity. Aminoacyl-tRNAs can still enter the A site and mRNA remains intact. Which step of translation is directly prevented?",
   "correct": "Formation of the peptide bond between the amino acid in the A site and the growing polypeptide chain.",
   "distractors": [
    "Recognition of the start codon by the small ribosomal subunit.",
    "Movement of the ribosome along the mRNA by one codon.",
    "Attachment of the correct amino acid to its tRNA by aminoacyl-tRNA synthetase."
   ],
   "why": "Peptidyl transferase catalyzes peptide bond formation between the A-site amino acid and the polypeptide in the P site. The translocation distractor confuses peptide bond formation with the next step, and the synthetase distractor occurs before the ribosome.",
   "n": 6,
   "options": [
    "Attachment of the correct amino acid to its tRNA by aminoacyl-tRNA synthetase.",
    "Formation of the peptide bond between the amino acid in the A site and the growing polypeptide chain.",
    "Recognition of the start codon by the small ribosomal subunit.",
    "Movement of the ribosome along the mRNA by one codon."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Water potential",
   "stem": "A plant cell has a solute potential of -0.6 MPa and a pressure potential of +0.2 MPa. It is placed in a solution with a water potential of -0.3 MPa. Assuming the cell wall and membrane are intact, which direction will water move initially?",
   "correct": "Into the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
   "distractors": [
    "Out of the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
    "Into the cell, because the cell's water potential is -0.8 MPa, lower than the solution's -0.3 MPa.",
    "No net movement, because the pressure potential and solute potential cancel each other."
   ],
   "why": "Cell water potential is -0.6 + 0.2 = -0.4 MPa; the solution is -0.3 MPa, so water moves down its potential gradient into the cell. The out-of-cell distractor reverses the gradient, and the -0.8 distractor subtracts pressure instead of adding it.",
   "n": 7,
   "options": [
    "Into the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
    "Out of the cell, because the cell's water potential is -0.4 MPa, lower than the solution's -0.3 MPa.",
    "No net movement, because the pressure potential and solute potential cancel each other.",
    "Into the cell, because the cell's water potential is -0.8 MPa, lower than the solution's -0.3 MPa."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Oxidative phosphorylation",
   "stem": "A cell is treated with oligomycin, which blocks the ATP synthase in the inner mitochondrial membrane. Electron transport continues, and oxygen is still present. What is the most direct short-term effect on the mitochondrion?",
   "correct": "The proton gradient across the inner membrane increases and ATP synthesis by oxidative phosphorylation stops.",
   "distractors": [
    "The proton gradient collapses and electron transport stops immediately because no ATP is made.",
    "Glycolysis stops because ATP synthase is also required in the cytosol.",
    "NADH is no longer oxidized because the electron transport chain requires ATP synthase to pass electrons."
   ],
   "why": "Electron transport keeps pumping protons, but without ATP synthase protons cannot return through it, so the gradient builds and ATP synthesis stops. The collapse distractor reverses the coupling, and the NADH distractor incorrectly makes electron flow depend directly on ATP synthase.",
   "n": 8,
   "options": [
    "The proton gradient collapses and electron transport stops immediately because no ATP is made.",
    "NADH is no longer oxidized because the electron transport chain requires ATP synthase to pass electrons.",
    "The proton gradient across the inner membrane increases and ATP synthesis by oxidative phosphorylation stops.",
    "Glycolysis stops because ATP synthase is also required in the cytosol."
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Genetic drift",
   "stem": "A small laboratory population of 40 beetles has no mutation, migration, or selection at one locus. The frequency of allele A fluctuates from 0.50 to 0.30 and then to 0.70 over several generations. Which evolutionary process best explains these changes?",
   "correct": "Genetic drift, because random sampling of alleles in a small population causes chance changes in allele frequency.",
   "distractors": [
    "Natural selection, because allele A rises and falls with the environment.",
    "Gene flow, because alleles move between populations.",
    "Hardy-Weinberg equilibrium, because allele frequencies remain constant in a population."
   ],
   "why": "With no mutation, migration, or selection, random changes in a small population are due to genetic drift. The selection distractor ignores the stated absence of selection, and the Hardy-Weinberg distractor confuses the null expectation with the observed fluctuation.",
   "n": 9,
   "options": [
    "Genetic drift, because random sampling of alleles in a small population causes chance changes in allele frequency.",
    "Natural selection, because allele A rises and falls with the environment.",
    "Gene flow, because alleles move between populations.",
    "Hardy-Weinberg equilibrium, because allele frequencies remain constant in a population."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Signal transduction",
   "stem": "In a cell, a growth factor binds a receptor tyrosine kinase and activates Ras. A mutant Ras protein binds GTP but cannot hydrolyze it to GDP. What is the most likely consequence for the cell's signaling?",
   "correct": "Ras remains active and keeps stimulating the downstream growth-promoting pathway even without growth factor.",
   "distractors": [
    "Ras remains inactive because it cannot release GTP after receptor activation.",
    "The receptor cannot autophosphorylate because Ras must hydrolyze GTP first.",
    "The downstream pathway is blocked because Ras needs GTP hydrolysis to activate its target."
   ],
   "why": "Ras is active when GTP-bound and turns itself off by hydrolyzing GTP; a mutant that cannot hydrolyze GTP stays active. The blocked-pathway distractor confuses the GTP-bound active state with the GDP-bound inactive state.",
   "n": 10,
   "options": [
    "The receptor cannot autophosphorylate because Ras must hydrolyze GTP first.",
    "Ras remains active and keeps stimulating the downstream growth-promoting pathway even without growth factor.",
    "Ras remains inactive because it cannot release GTP after receptor activation.",
    "The downstream pathway is blocked because Ras needs GTP hydrolysis to activate its target."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Meiosis: crossover and allele segregation",
   "stem": "A germ cell is heterozygous at locus A (Aa). During prophase I, one crossover occurs between the A locus and the centromere, involving one chromatid from each homolog; no other crossovers occur. When meiosis I finishes, which statement best describes the two daughter cells?",
   "correct": "Both daughter cells contain one A chromatid and one a chromatid.",
   "distractors": [
    "One daughter cell contains two A chromatids and the other contains two a chromatids.",
    "One daughter cell contains one A and one a chromatid, while the other contains two A chromatids.",
    "Both daughter cells contain only recombinant chromatids, so each is homozygous at locus A."
   ],
   "why": "The crossover leaves each homolog carrying one A and one a chromatid; homolog separation in meiosis I therefore puts one mixed dyad in each daughter. The first distractor wrongly assumes meiosis I always yields daughters carrying a single allele.",
   "n": 11,
   "options": [
    "One daughter cell contains one A and one a chromatid, while the other contains two A chromatids.",
    "Both daughter cells contain one A chromatid and one a chromatid.",
    "One daughter cell contains two A chromatids and the other contains two a chromatids.",
    "Both daughter cells contain only recombinant chromatids, so each is homozygous at locus A."
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Y-linked inheritance",
   "stem": "A man with a rare Y-linked condition has a daughter and a son. The daughter later has a son with an unaffected man. What is the probability that the daughter's son has the condition?",
   "correct": "0",
   "distractors": [
    "1/2",
    "1/4",
    "1"
   ],
   "why": "The allele is on the Y chromosome, so the daughter has no copy to transmit. The misconception is that a grandfather's Y-linked allele can pass through a daughter or behave like an autosomal allele.",
   "n": 12,
   "options": [
    "1",
    "1/2",
    "1/4",
    "0"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Incomplete dominance",
   "stem": "In snapdragons, flower color shows incomplete dominance: RR is red, rr is white, and Rr is pink. Two pink plants are crossed, and 200 offspring are produced. How many of the offspring are expected to be pink?",
   "correct": "100 offspring",
   "distractors": [
    "50 offspring",
    "150 offspring",
    "200 offspring"
   ],
   "why": "Rr × Rr gives 1 RR : 2 Rr : 1 rr, so half are pink. The misconception is either blending inheritance (all pink) or treating pink as dominant (three-fourths pink).",
   "n": 13,
   "options": [
    "200 offspring",
    "50 offspring",
    "100 offspring",
    "150 offspring"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Allopolyploidy",
   "stem": "Species A has 2n = 14 and species B has 2n = 18. A hybrid formed from one gamete of each species is sterile. After chromosome doubling, a fertile allopolyploid is produced. How many chromosomes are in each somatic cell of the allopolyploid?",
   "correct": "32 chromosomes",
   "distractors": [
    "16 chromosomes",
    "28 chromosomes",
    "36 chromosomes"
   ],
   "why": "The gametes contribute 7 and 9 chromosomes, making a 16-chromosome hybrid; doubling gives 32. The misconception is to forget that gametes are haploid or to double only one parent's set.",
   "n": 14,
   "options": [
    "28 chromosomes",
    "32 chromosomes",
    "16 chromosomes",
    "36 chromosomes"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Plant alternation of generations",
   "stem": "A fern sporophyte has 2n = 32 chromosomes. It produces spores by meiosis. Each spore grows into a gametophyte that produces gametes by mitosis. Which chromosome numbers are correct for a spore, a gamete, and the zygote formed after fertilization?",
   "correct": "Spore 16, gamete 16, zygote 32",
   "distractors": [
    "Spore 16, gamete 8, zygote 16",
    "Spore 32, gamete 16, zygote 32",
    "Spore 8, gamete 8, zygote 16"
   ],
   "why": "Meiosis makes haploid spores (16), and gametes are made by mitosis so they are also 16; fertilization restores 32. The misconception is that plant gametes are made directly by meiosis.",
   "n": 15,
   "options": [
    "Spore 16, gamete 16, zygote 32",
    "Spore 16, gamete 8, zygote 16",
    "Spore 32, gamete 16, zygote 32",
    "Spore 8, gamete 8, zygote 16"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Gene flow",
   "stem": "A lake population of 900 fish has allele A frequency 0.30. A nearby stream population has allele A frequency 0.70. Exactly 100 stream fish migrate into the lake and join the breeding population. Assuming equal reproductive success and no other changes, what is the allele A frequency in the lake population after migration?",
   "correct": "0.34",
   "distractors": [
    "0.50",
    "0.30",
    "0.38"
   ],
   "why": "The new frequency is (900 × 0.30 + 100 × 0.70)/1000 = 0.34. The misconception is to average the two frequencies equally or to ignore the added population size.",
   "n": 16,
   "options": [
    "0.50",
    "0.34",
    "0.30",
    "0.38"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "X-linked Hardy–Weinberg",
   "stem": "In a population at Hardy–Weinberg equilibrium, an X-linked recessive condition affects 1 in 50 males. What percentage of females in the population is expected to be carriers?",
   "correct": "About 3.9%",
   "distractors": [
    "About 2.0%",
    "About 0.04%",
    "About 1.0%"
   ],
   "why": "Male incidence gives q = 0.02, so female carrier frequency is 2pq = 2(0.98)(0.02) ≈ 0.039. The misconception is to set carrier frequency equal to q or to q².",
   "n": 17,
   "options": [
    "About 0.04%",
    "About 2.0%",
    "About 1.0%",
    "About 3.9%"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Linked genes",
   "stem": "In a plant, genes A and B are 20 map units apart on the same chromosome. A plant with genotype AB/ab (alleles A and B in coupling) self-fertilizes. What fraction of the offspring is expected to be aabb?",
   "correct": "0.16",
   "distractors": [
    "0.25",
    "0.40",
    "0.01"
   ],
   "why": "The ab gamete frequency is (1 − 0.20)/2 = 0.40, so aabb requires two ab gametes: 0.40² = 0.16. The misconception is to treat linked genes as independent (1/4) or to forget to square the gamete frequency.",
   "n": 18,
   "options": [
    "0.25",
    "0.16",
    "0.01",
    "0.40"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Bacterial transformation",
   "stem": "Heat-killed virulent pneumococci are mixed with live nonvirulent pneumococci. Some live cells become virulent. When DNase is added to the mixture before incubation, no virulent live cells appear. Which conclusion is best supported?",
   "correct": "DNA from the killed cells transformed the live cells.",
   "distractors": [
    "Protein from the killed cells transformed the live cells.",
    "The live cells became virulent through heat-induced mutation.",
    "The live cells became virulent by conjugation with killed cells."
   ],
   "why": "DNase destroys DNA and prevents the change, so DNA is the transforming material. The misconception is that protein carries the information or that heat itself causes the new virulence.",
   "n": 19,
   "options": [
    "DNA from the killed cells transformed the live cells.",
    "The live cells became virulent by conjugation with killed cells.",
    "Protein from the killed cells transformed the live cells.",
    "The live cells became virulent through heat-induced mutation."
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "X-linked carrier probability",
   "stem": "A woman has a brother with an X-linked recessive disorder. Their parents both have normal phenotypes. What is the probability that the woman is a carrier of the disorder?",
   "correct": "1/2",
   "distractors": [
    "2/3",
    "1/4",
    "1"
   ],
   "why": "The affected brother inherited the mutant X from their carrier mother; the father is normal, so the daughter has a 1/2 chance of inheriting that X. The misconception is to apply the autosomal recessive sibling rule of 2/3.",
   "n": 20,
   "options": [
    "1/4",
    "2/3",
    "1",
    "1/2"
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Oogenesis",
   "stem": "A human primary oocyte from a woman heterozygous for an autosomal gene (Aa) completes meiosis and produces a functional ovum. How many functional ova result from this one primary oocyte, and what is the probability that the ovum carries allele A?",
   "correct": "One ovum; probability 1/2",
   "distractors": [
    "Four ova; probability 1/2",
    "One ovum; probability 1/4",
    "Two ova; probability 1/2"
   ],
   "why": "Oogenesis produces one functional ovum plus polar bodies, and segregation of Aa gives a 1/2 chance for A. The misconception is that meiosis always yields four functional gametes, as in spermatogenesis.",
   "n": 21,
   "options": [
    "Four ova; probability 1/2",
    "One ovum; probability 1/4",
    "One ovum; probability 1/2",
    "Two ova; probability 1/2"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Oncogene activation",
   "stem": "A leukemia cell carries a reciprocal translocation that fuses the BCR gene to the ABL gene, producing a fusion protein with constant kinase activity. Which outcome best explains why this cell divides more than normal cells?",
   "correct": "A proto-oncogene has become an oncogene that signals cell division without normal controls.",
   "distractors": [
    "A tumor-suppressor gene has been lost, so cell division is unchecked.",
    "The translocation removes the promoter, so the gene is not expressed.",
    "The fusion protein increases DNA repair and prevents cell death."
   ],
   "why": "ABL is a proto-oncogene; the BCR-ABL fusion is constitutively active and drives division. The misconception is that cancer-causing translocations always remove a tumor-suppressor function.",
   "n": 22,
   "options": [
    "A tumor-suppressor gene has been lost, so cell division is unchecked.",
    "The translocation removes the promoter, so the gene is not expressed.",
    "The fusion protein increases DNA repair and prevents cell death.",
    "A proto-oncogene has become an oncogene that signals cell division without normal controls."
   ],
   "answer": "D"
  },
  {
   "course": "AP Biology",
   "unit": "Mendelian probability",
   "stem": "A person with an autosomal dominant condition is heterozygous (Aa) and has complete penetrance. Their partner is unaffected (aa). They plan to have two children. What is the probability that both children are unaffected?",
   "correct": "1/4",
   "distractors": [
    "1/2",
    "3/4",
    "1/16"
   ],
   "why": "Each child has a 1/2 chance of inheriting aa from Aa × aa, so two unaffected children give (1/2)(1/2) = 1/4. The 1/2 distractor uses only one child's probability.",
   "n": 23,
   "options": [
    "1/4",
    "3/4",
    "1/16",
    "1/2"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Codominance",
   "stem": "In humans, the MN blood group has two codominant alleles, M and N; genotypes MM, MN, and NN give M, MN, and N phenotypes. Two MN parents have three children. Assuming independent births, what is the probability that all three children have the MN phenotype?",
   "correct": "1/8",
   "distractors": [
    "1/2",
    "1/4",
    "3/8"
   ],
   "why": "Each child of MN × MN has a 1/2 chance of being MN, so three in a row give (1/2)^3 = 1/8. The 3/8 distractor is the probability of exactly one MN child, not all three.",
   "n": 24,
   "options": [
    "1/8",
    "1/2",
    "1/4",
    "3/8"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Dihybrid testcross",
   "stem": "In pea plants, round (R) is dominant to wrinkled (r), and yellow (Y) is dominant to green (y). The two genes assort independently. A plant with genotype RrYy is crossed with a plant with genotype rryy. What fraction of the offspring is expected to be round and yellow?",
   "correct": "1/4",
   "distractors": [
    "9/16",
    "1/2",
    "3/4"
   ],
   "why": "RrYy makes four gamete types equally; only RY combined with ry gives RrYy, or round yellow, so the fraction is 1/4. The 9/16 distractor comes from RrYy × RrYy, not a testcross.",
   "n": 25,
   "options": [
    "3/4",
    "1/4",
    "9/16",
    "1/2"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "X-linked inheritance",
   "stem": "A woman is a carrier of an X-linked recessive condition (X^C X^c). Her partner has the condition (X^c Y). What fraction of their daughters is expected to be affected?",
   "correct": "1/2",
   "distractors": [
    "0",
    "1/4",
    "3/4"
   ],
   "why": "Every daughter gets X^c from her affected father, and half get X^c from the mother, producing X^c X^c in half of daughters. The 0 distractor incorrectly assumes daughters cannot be affected by an X-linked recessive allele.",
   "n": 26,
   "options": [
    "1/4",
    "3/4",
    "1/2",
    "0"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "PCR",
   "stem": "A PCR reaction begins with one double-stranded DNA molecule. The program runs three complete cycles of denaturation, annealing, and extension, and every product is amplified in each later cycle. How many double-stranded DNA molecules are present after the third cycle?",
   "correct": "8",
   "distractors": [
    "4",
    "6",
    "16"
   ],
   "why": "Each PCR cycle doubles the number of double-stranded molecules, so three cycles give 2^3 = 8. The 6 distractor treats amplification as linear addition rather than exponential doubling.",
   "n": 27,
   "options": [
    "6",
    "8",
    "16",
    "4"
   ],
   "answer": "B"
  },
  {
   "course": "AP Biology",
   "unit": "Translation",
   "stem": "An mRNA has a 5′ cap and a coding region with 90 nucleotides between the start codon and the stop codon, including the start codon but excluding the stop codon. How many amino acids are specified by this coding region?",
   "correct": "30",
   "distractors": [
    "29",
    "31",
    "90"
   ],
   "why": "Ninety nucleotides form 90/3 = 30 codons, and the start codon does code for methionine, so 30 amino acids are specified. The 29 distractor subtracts the start codon even though it is translated.",
   "n": 28,
   "options": [
    "30",
    "31",
    "90",
    "29"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "DNA structure",
   "stem": "A double-stranded DNA molecule contains 1000 base pairs. Exactly 30% of the bases are adenine. Assuming standard complementary base pairing, how many hydrogen bonds hold the two strands together?",
   "correct": "2400",
   "distractors": [
    "3000",
    "2000",
    "1200"
   ],
   "why": "Of 2000 bases, 600 are A and 600 are T, leaving 400 G and 400 C; thus 600 AT pairs (2 H bonds each) and 400 GC pairs (3 each) give 1200 + 1200 = 2400. The 3000 distractor wrongly treats every pair as GC.",
   "n": 29,
   "options": [
    "2400",
    "3000",
    "2000",
    "1200"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Gel electrophoresis",
   "stem": "A DNA sample is cut with a restriction enzyme, producing fragments of 4.0 kb, 2.5 kb, and 1.5 kb. The fragments are loaded into one lane and separated by gel electrophoresis. Assuming normal gel behavior, which fragment will migrate farthest from the well?",
   "correct": "1.5 kb fragment",
   "distractors": [
    "4.0 kb fragment",
    "2.5 kb fragment",
    "All three will remain in one band"
   ],
   "why": "Smaller DNA fragments move more easily through the gel matrix, so the 1.5 kb fragment travels farthest. The 4.0 kb distractor reverses the size–migration relationship.",
   "n": 30,
   "options": [
    "2.5 kb fragment",
    "4.0 kb fragment",
    "1.5 kb fragment",
    "All three will remain in one band"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Chi-square genetics",
   "stem": "A monohybrid cross is expected to produce a 3:1 phenotypic ratio. In a sample of 400 offspring, 280 show the dominant phenotype and 120 show the recessive phenotype. Using expected numbers of 300 dominant and 100 recessive, what is the chi-square value for these data?",
   "correct": "5.33",
   "distractors": [
    "1.33",
    "4.00",
    "2.67"
   ],
   "why": "Chi-square is (280−300)^2/300 + (120−100)^2/100 = 1.33 + 4.00 = 5.33. The 1.33 distractor includes only the dominant-phenotype term and omits the recessive term.",
   "n": 31,
   "options": [
    "5.33",
    "1.33",
    "2.67",
    "4.00"
   ],
   "answer": "A"
  },
  {
   "course": "AP Biology",
   "unit": "Meiosis",
   "stem": "A human oogonium has 46 chromosomes. After DNA replication and before meiosis I begins, how many sister chromatids are present in the primary oocyte?",
   "correct": "92",
   "distractors": [
    "46",
    "23",
    "184"
   ],
   "why": "Replication converts each of the 46 chromosomes into two sister chromatids, giving 92 chromatids while the chromosome count stays 46. The 46 distractor confuses chromosome number with chromatid number.",
   "n": 32,
   "options": [
    "46",
    "184",
    "92",
    "23"
   ],
   "answer": "C"
  },
  {
   "course": "AP Biology",
   "unit": "Pedigree probability",
   "stem": "A healthy woman has two parents who are both carriers of an autosomal recessive condition. Her partner is a known carrier of the same condition. What is the probability that their first child is affected?",
   "correct": "1/6",
   "distractors": [
    "1/4",
    "1/8",
    "2/3"
   ],
   "why": "Among healthy children of two carriers, the woman has a 2/3 chance of being a carrier; if she is, carrier × carrier gives a 1/4 chance of an affected child, so (2/3)(1/4) = 1/6. The 1/4 distractor ignores her 2/3 carrier probability.",
   "n": 33,
   "options": [
    "1/8",
    "1/4",
    "2/3",
    "1/6"
   ],
   "answer": "D"
  }
 ]
};
