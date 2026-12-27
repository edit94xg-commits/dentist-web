export type Treatment = {
  slug: string;
  name: string;
  intro: string;
  benefits: string[];
  steps: string[];
  faqs: [string, string][];
};

export const TREATMENTS: Treatment[] = [
  {
    slug: "dental-implants",
    name: "Dental Implants",
    intro: "An implant is a small post placed in the jaw to support a crown, bridge or denture where a tooth is missing.",
    benefits: ["Fills a gap without reshaping neighbouring teeth in many cases", "Can help with chewing and speaking", "Cleaned much like natural teeth"],
    steps: ["Examination, medical history and imaging", "Placement of the implant under local anaesthetic", "Healing, often over several months", "Fitting of the crown or other restoration"],
    faqs: [["Is everyone suitable?", "No. Gum health, bone, smoking and medical conditions all matter."], ["Are there risks?", "Yes, including infection and implant failure. Your dentist should discuss them before you decide."]],
  },
  {
    slug: "root-canal",
    name: "Root Canal",
    intro: "Root canal treatment removes inflamed or infected tissue from inside a tooth, then cleans and seals the space.",
    benefits: ["May allow you to keep the natural tooth", "Aims to remove the source of infection"],
    steps: ["Examination and X-ray", "Local anaesthetic and isolation of the tooth", "Cleaning and shaping of the canals", "Filling, and often a crown later"],
    faqs: [["Will it hurt?", "Local anaesthetic is used. Some soreness afterwards is common; contact the clinic if it is severe."], ["How many visits?", "Often one to three, depending on the tooth."]],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    intro: "Whitening uses a peroxide-based gel to lighten the shade of natural teeth under dental supervision.",
    benefits: ["Can lighten many kinds of staining", "Does not remove tooth structure in the way veneers can"],
    steps: ["Check-up to rule out decay and gum problems", "Shade recorded", "In-clinic session or custom trays for home", "Review"],
    faqs: [["Will crowns or fillings change colour?", "No. Gel does not lighten restorations."], ["Any side effects?", "Temporary sensitivity and gum irritation can occur."]],
  },
  {
    slug: "orthodontics",
    name: "Orthodontics",
    intro: "Orthodontic treatment moves teeth gradually using braces or clear aligners.",
    benefits: ["Can improve alignment and bite", "Aligned teeth may be easier to clean"],
    steps: ["Assessment with photos and imaging", "Treatment plan", "Regular adjustments or aligner changes", "Retainers to hold the result"],
    faqs: [["How long does it take?", "It varies widely; your orthodontist estimates it after assessment."], ["Do I need a retainer?", "Usually yes, because teeth tend to move back."]],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    intro: "Cosmetic options such as bonding, veneers and crowns change the appearance of teeth.",
    benefits: ["Can repair small chips and gaps", "Options range from minimal to more involved"],
    steps: ["Discussion of goals", "Examination and mock-up where useful", "Preparation and placement", "Review and maintenance advice"],
    faqs: [["Are veneers permanent?", "Often enamel is removed, so it is a long-term commitment. Veneers also wear and need replacing."], ["What should come first?", "Decay and gum disease should be treated before cosmetic work."]],
  },
  {
    slug: "pediatric-dentistry",
    name: "Pediatric Dentistry",
    intro: "Dental care for infants, children and teenagers, with attention to growth and comfort.",
    benefits: ["Early visits help a child get used to the clinic", "Problems can be noticed sooner", "Parents get brushing and diet guidance"],
    steps: ["A gentle introduction", "Check of teeth, gums and development", "Cleaning or preventive care if appropriate", "Advice for home"],
    faqs: [["When should the first visit be?", "Commonly by the first birthday or when the first teeth appear."], ["Do baby teeth matter?", "Yes. They help with eating, speech and holding space for adult teeth."]],
  },
];
