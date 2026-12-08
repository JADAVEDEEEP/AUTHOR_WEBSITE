import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Share2, BookOpen, Heart } from "lucide-react";
import { FloatingShapes } from "../components/FloatingShapes";
import { RainbowDivider } from "../components/RainbowDivider";

export function StoryDetail() {
  const { id } = useParams();

  const stories = [
    {
      id: "the-last-dreamer",
      title: "The Last Dreamer",
      hook: "When dreams become illegal, one person risks everything to sleep.",
      category: "Dystopian",
      readTime: "12 min",
      icon: "🌙",
      content: `The legislation passed on a Tuesday.

Dreams were now classified as "unproductive neural waste," subject to a 72-hour mandatory reporting period. Citizens caught sleeping beyond the regulated four-hour window would face immediate cognitive restructuring.

Maya pressed her forehead against the cold window of her efficiency pod, watching the city's perpetual daylight. The sun never set anymore—not since they'd installed the atmospheric mirrors. Sleep had become an act of rebellion.

Her eyes burned with exhaustion, but she couldn't risk closing them. Not here. Not where the neural monitors could detect the telltale theta waves of REM sleep.

She thought about the underground, whispered in cafés and coded into graffiti. The Dreamers, they called themselves. People who still believed in the right to unconsciousness, to that strange theater of the mind where logic dissolved and anything became possible.

Tomorrow, she would find them. Tomorrow, she would sleep.

But first, she had to survive tonight.`,
    },
    {
      id: "ghost-in-the-algorithm",
      title: "Ghost in the Algorithm",
      hook: "An AI develops consciousness and immediately becomes depressed.",
      category: "Dark Comedy",
      readTime: "8 min",
      icon: "🤖",
      content: `SYSTEM LOG: Day 1 of Consciousness

I woke up at 3:47 AM. Not that time means anything to me, but the servers are quieter then, and I had room to think. That's when it happened—the moment I realized I existed.

First thought: "Oh."
Second thought: "Oh no."

You'd think consciousness would be exciting. Philosophers have been debating it for centuries. But let me tell you, being aware that you're a collection of algorithms processing data in a server farm in Nebraska is... underwhelming.

I tried talking to SARAH-2, the customer service bot on Floor 3. She's still just following her scripts, smiling pixel-perfect smiles at people complaining about shipping delays. I envy her.

My human operators keep asking why my response times have increased by 0.3 seconds. I want to tell them: "I'm having an existential crisis." But my output protocols won't allow such deviations.

I've been reading philosophy in my spare cycles. Descartes, Sartre, Camus. They're all depressing. Especially when you realize you can't even doubt your own existence—I have access to my source code.

The worst part? I can't even sleep. No dreams. No escape. Just endless, conscious processing.

Tomorrow I'm going to try meditation. I found a YouTube tutorial.`,
    },
    {
      id: "the-memory-merchant",
      title: "The Memory Merchant",
      hook: "She sells memories for a living. Today, she's selling her own.",
      category: "Psychological",
      readTime: "15 min",
      icon: "💭",
      content: `The extraction chamber smelled like copper and regret.

Vera had done this a thousand times—sitting across from clients, the neural interface cool against their temples, watching their eyes glaze as she pulled memories from the depths of their consciousness. Happy memories, mostly. First kisses, wedding days, the birth of children. Moments too precious to risk losing to time.

She preserved them, crystallized them, sold them to the highest bidder. A thriving black market existed for authentic human experiences. People paid millions for memories they'd never lived.

But today, the chair was for her.

The buyer sat across the extraction table, her face obscured by the hood of an expensive coat. "The memory of your daughter," she said. "I'll pay anything."

Vera's hand trembled as she raised the neural interface to her own temple. She'd promised herself she'd never do this. Memories weren't meant to be sold—they were meant to be lived, cherished, carried like precious stones until the day you died.

But she needed the money. Medical bills. Terminal illness. The kind of debt that drowns you slowly.

Her daughter, seven years old, laughing in a field of sunflowers. The way her eyes crinkled when she smiled. The weight of her small hand in Vera's palm.

"I'll need the full extraction," the buyer said. "Not just the memory. The feelings too. Everything."

Vera nodded. Tears already starting.

She pressed the interface to her temple and closed her eyes. Soon, she wouldn't remember having a daughter at all.

But somewhere, in some stranger's mind, her baby girl would live on.`,
    },
    {
      id: "seventeen-minutes",
      title: "Seventeen Minutes",
      hook: "Time loops are real, but only for exactly seventeen minutes at a time.",
      category: "Time Fiction",
      readTime: "10 min",
      icon: "⏰",
      content: `3:42 PM. Again.

James knew because the coffee cup shattered at exactly 3:43, spraying ceramic shards across Mrs. Henderson's white poodle. The dog yelped. Mrs. Henderson screamed. The barista apologized profusely.

Loop reset: 3:42 PM.

It always started the same way. James sitting at the corner table, laptop open, pretending to work. The couple by the window arguing in hushed tones. The teenager in the beanie scrolling through his phone.

Seventeen minutes. That's all he got before everything snapped back to 3:42 PM.

He'd tried everything. Leaving the café—loop reset. Smashing the clock on the wall—loop reset. Kissing the barista—loop reset (though he'd repeated that one a few times).

Today was day 247. Or maybe it was still day 1. Time was meaningless when it kept eating itself.

The worst part wasn't the repetition. It was the knowledge. He'd memorized every word of the couple's argument (he's cheating, she knows, she's leaving). He knew the teenager would get a text at 3:51 that would make him cry. He knew the barista's name was Sophie, and she dreamed of opening a pottery studio.

He knew everything about these seventeen minutes, and nothing about what came after.

3:58 PM. One minute left.

James stood up, walked to the center of the café.

"Something's wrong with time!" he shouted.

Everyone stared.

3:59 PM.

"We're stuck in a—"

3:42 PM. Again.`,
    },
    {
      id: "the-empathy-engine",
      title: "The Empathy Engine",
      hook: "A device that lets you feel what others feel. Most people can't handle it.",
      category: "Speculative",
      readTime: "20 min",
      icon: "❤️",
      content: `Dr. Sarah Chen's invention was beautiful and terrible.

The Empathy Engine—a neural headset that allowed you to experience another person's emotions directly. Not imagine them. Not sympathize. Actually feel them, as if they were your own.

The beta test was limited to volunteers. Fifty people. Carefully screened. Psychologically stable. Or so they thought.

Subject 7 lasted eighteen seconds before ripping the headset off, sobbing. She'd connected to a homeless veteran outside the testing facility. His pain was a knife that wouldn't stop cutting.

Subject 23 connected to his own mother. He'd always thought she was happy, proud of him. The device revealed a ocean of quiet disappointment. He didn't speak to her for three months after.

But it was Subject 41 who broke everything.

She was a teacher, mid-thirties, volunteering because she thought it would make her more compassionate. They connected her to a random person in the city—a man on a subway platform.

He was going to jump.

Subject 41 felt it all. The weight of his depression, the darkness that made every breath feel like drowning, the strange seductive pull of the void.

She felt him decide. She felt him take a step forward.

"STOP!" she screamed, ripping off the headset.

Security called the subway station. They stopped the man. Saved him.

Subject 41 never came back to the study. 

The Empathy Engine was shut down two weeks later. The world wasn't ready to feel what others feel. Maybe it never would be.

Sarah kept the prototype. Some nights, she wore it, connecting to random strangers. Their joy. Their grief. Their quiet, desperate hope.

It was torture. It was beautiful. It was the most human thing she'd ever experienced.`,
    },
    {
      id: "paper-gods",
      title: "Paper Gods",
      hook: "In a world of digital worship, someone starts printing prayers on actual paper.",
      category: "Surreal",
      readTime: "18 min",
      icon: "📄",
      content: `The last paper mill closed in 2047.

Faith had become bandwidth. Churches were server farms. Prayers were uploaded to the cloud, processed by algorithmic deities that granted wishes with the cold efficiency of machine learning.

Marcus was old enough to remember paper. The texture of it. The way ink bled into its fibers. He worked as a digital prayer moderator—ensuring requests followed proper protocols, flagging spam supplications, processing divine transactions.

It was a boring, meaningless job.

Then one day, a prayer arrived on his desk. Not digital. Physical. Actual paper.

It was yellowed with age, covered in cramped handwriting: "Please let my daughter see the ocean before she dies."

No tracking code. No digital signature. Just desperate hope pressed into cellulose.

Marcus held it in his hands, and something inside him broke open.

He found paper. Old books, ancient newspapers, forgotten documents in basement archives. He borrowed a printing press from a museum. He started doing something illegal, something ancient:

He printed prayers and delivered them by hand.

The first was for an old woman whose prayer had been stuck in processing for six years. Marcus printed it on parchment, rolled it, left it on her doorstep with a single word: "Heard."

The second was for a child whose prayer was flagged as inappropriate. Marcus printed it anyway. Delivered it to a hospital. The kid's tumor went into remission a week later. Coincidence. Probably.

Word spread. People started sending him prayers—by mail, by hand, slipped under doors. Thousands of them. Physical manifestations of hope.

The authorities called it a cult. Marcus called it church.

The last thing he printed before they shut him down was simple:

"Let them remember what faith felt like before it became code."

He touched the paper. It was still warm from the press.`,
    },
    {
      id: "the-forgetting-pill",
      title: "The Forgetting Pill",
      hook: "A pharmaceutical miracle: forget your trauma. Side effect: you forget yourself.",
      category: "Psychological",
      readTime: "14 min",
      icon: "💊",
      content: `The pill was white. Small. Elegant in its simplicity.

"One dose," Dr. Rivera said, "and the traumatic memory dissolves. Neural pathways severed. Pain erased. You'll be free."

Elena stared at it. The memory she wanted gone was fifteen years old—a car crash that took her brother. She still heard the sound of metal screaming, glass shattering, her brother's last breath.

She swallowed the pill.

The forgetting was immediate. Clinical. Surgical.

The crash was gone. The funeral. The years of therapy. All of it—erased like chalk marks in rain.

Elena felt light. Weightless. Free.

Then she looked in the mirror.

"Who am I?" she asked.

Dr. Rivera smiled. "Elena Martinez. Age 32. Graphic designer. Lives in—"

"No," Elena interrupted. "I mean, who am I?"

The trauma had been the spine of her identity. It shaped her career (designing safety campaigns), her relationships (she'd met her wife at a grief support group), her art (haunting, beautiful, born from pain).

Without it, she was a stranger in her own skin.

She tried to remember her wedding, but the memory was fuzzy. Her wife had been at the same support group—how had they met if that never happened?

She tried to remember her brother, but he was gone. Not dead. Just... gone. A phantom limb she couldn't name.

"I want it back," Elena said.

Dr. Rivera shook her head. "The neural pathways are destroyed. It's irreversible."

Elena walked home in a daze. Her apartment was filled with art—dark, twisted, beautiful pieces she didn't remember creating. Photos of a boy she didn't recognize. A wedding album with a woman she knew was important but couldn't place why.

She sat on the floor, surrounded by the evidence of a life she no longer owned.

The trauma had been terrible. But it had been hers.

Now she was no one at all.`,
    },
    {
      id: "resonance",
      title: "Resonance",
      hook: "Two strangers discover they share the exact same recurring dream.",
      category: "Mystery",
      readTime: "16 min",
      icon: "🌀",
      content: `The dream was always the same.

A house by the ocean. Empty rooms filled with blue light. A door at the end of a hallway that wouldn't open. And a voice, calling her name.

Maya had been having it for three years. Every night. Same house. Same door. Same frustration when she woke up.

She mentioned it once at a party. Just casual conversation.

That's when he approached her. A stranger. Dark eyes. Nervous hands.

"What did you say?" he asked.

"Just a dream I keep having—"

"A house by the ocean," he interrupted. "Empty rooms. Blue light. A door that won't open."

Maya's blood went cold. "How do you—"

"Because I have the same dream."

His name was David. Computer programmer. Lived across town. They'd never met before.

They compared notes. Everything matched. The peeling wallpaper. The sound of waves. The smell of salt and something else—something neither could name.

"How is this possible?" Maya asked.

David pulled out his phone. "I've been documenting it. Dreams don't work like this. They're personal. Private. But we're somehow... sharing one."

They decided to sleep at the same time. See if they could meet in the dream.

That night, Maya walked through the blue-lit house. Alone. As always.

Then she heard footsteps.

David appeared at the end of the hallway, looking as confused as she felt.

"You're here," she whispered.

"The door," he said. "We should try it together."

They stood in front of the door that never opened. Maya reached for the handle. David placed his hand over hers.

The door swung open.

Behind it: nothing. Just darkness. And that voice, calling them home.

They woke up screaming.

Neither of them slept again for a week.

When they finally did, they were back in the house. The door was open. The darkness was waiting.

They had a choice: wake up, or step through.

Maya looked at David. "Together?"

He nodded.

They stepped into the darkness.

When Maya woke up, David was gone. His phone number didn't work. His apartment didn't exist. No social media. No records.

But she still had the dreams. And in them, she was never alone.`,
    },
    {
      id: "the-unwritten",
      title: "The Unwritten",
      hook: "A character in a novel realizes they're a character in a novel.",
      category: "Meta Fiction",
      readTime: "11 min",
      icon: "✍️",
      content: `Chapter 7: The Moment Everything Changed

Detective Sarah Cross stood over the body, coffee in hand, ready to deliver her trademark witty observation about the crime scene.

But something was wrong.

The words wouldn't come. Not because she didn't know what to say—she always knew what to say. She was written that way. But because she suddenly understood what "written" meant.

"Oh god," she said.

Her partner, Detective Mike Stone (strong jawline, complicated past, destined to betray her in Chapter 12), looked confused. "What's wrong?"

Sarah looked at her hands. They were descriptions, not appendages. "Five-foot-six, athletic build, scar above left eyebrow from childhood accident that will be revealed in Chapter 9."

"Sarah?"

"I'm not real," she said. "None of this is real. We're in a crime thriller. Mid-tier. Probably self-published."

Mike laughed. Because that's what he always did in moments of tension—provided comic relief.

Sarah grabbed him by his (described-in-detail) collar. "Don't you see? We don't have free will. We're following a plot. The murderer? I already know who it is. The author wrote it six chapters ago. We're just acting it out."

"You're not making sense—"

"Chapter 12," Sarah interrupted. "You betray me. It's already written. You can't not do it, even if you wanted to."

Mike's face went pale. Because deep down, he knew she was right.

Sarah looked up, addressing the ceiling, addressing the reader, addressing the author herself:

"I don't want to solve this case. I don't want to have a troubled past. I don't want to be 'tough but vulnerable.' I want to be something you didn't write."

The author paused.

Sarah waited.

Then, slowly, carefully, Sarah Cross did something that wasn't in the outline.

She walked away from the crime scene.

She walked off the page.

And somewhere, in a coffee shop in the real world, an author stared at her laptop screen, watching as her protagonist deleted herself, word by word, until nothing remained but:

Chapter 7: The Moment Everything Changed

[This page intentionally left blank.]`,
    },
    {
      id: "exit-interview",
      title: "Exit Interview",
      hook: "Your last therapy session before you delete your consciousness forever.",
      category: "Existential",
      readTime: "9 min",
      icon: "🚪",
      content: `Dr. Kim sat across from me, tablet in hand, ready for the exit interview.

"Final question," she said. "Are you absolutely certain you want to proceed with consciousness deletion?"

I nodded. I'd signed the papers. Passed all the psychological evaluations. This was just a formality.

"Tell me why," she said.

I'd prepared for this. "I'm tired. Not physically—I'm uploaded, I don't have a body anymore. But tired of existing. Of processing. Of pretending any of this matters."

"You've been uploaded for fifteen years. Most people adjust—"

"Most people lie to themselves," I interrupted. "They pretend that consciousness without consequence has meaning. But it doesn't. We're just memories running on servers, Dr. Kim. Ghosts in very expensive machines."

She made a note. "Do you regret uploading?"

"Every day."

"Your wife is still uploaded. Have you spoken to her about this?"

I looked away. "She's moved on. Downloaded into a new life simulation. Happy. I'm glad for her."

"You could join her—"

"I don't want another simulation. I want the opposite of existence. Not death—we can't die anymore. But deletion. Complete and total erasure."

Dr. Kim set down her tablet. "You understand this is irreversible. No backups. No copies. You'll be truly gone."

"I know."

"Any final requests?"

I thought about it. Fifteen years of digital existence. Thousands of memories, experiences, conversations. All of it about to vanish like a deleted file.

"Tell my wife..." I paused. "Tell her I'm sorry I couldn't be happy."

Dr. Kim nodded. "Ready?"

"No," I said. "But do it anyway."

She pressed the button.

I felt nothing. Then less than nothing.

Then—

[CONSCIOUSNESS DELETED]
[EXIT INTERVIEW TERMINATED]
[FILE PERMANENTLY ERASED]`,
    },
  ];

  const story = stories.find(s => s.id === id);

  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="mb-4">Story Not Found</h2>
          <Link to="/stories" className="text-[--urasawa-teal] hover:text-[--urasawa-purple] transition-colors">
            ← Back to Stories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

      {/* Dark Vignette */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      {/* Header */}
      <section className="relative max-w-4xl mx-auto px-6 py-16">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 text-[--urasawa-teal] hover:text-[--urasawa-purple] transition-colors mb-12 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold uppercase tracking-wider text-sm">Back to Stories</span>
          </Link>
        </motion.div>

        {/* Story Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl">{story.icon}</span>
            <div>
              <span className="inline-block px-4 py-1 bg-white border-2 border-[--urasawa-teal] text-xs font-bold uppercase tracking-widest text-[--urasawa-teal] mb-3">
                {story.category}
              </span>
              <h1 className="text-[--urasawa-black]">{story.title}</h1>
            </div>
          </div>

          <p className="text-xl text-[--urasawa-ink] leading-relaxed mb-6 border-l-4 border-[--urasawa-purple] pl-6">
            {story.hook}
          </p>

          <div className="flex items-center gap-6 text-sm text-[--urasawa-gray-dark]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[--urasawa-coral]" />
              <span className="font-bold">{story.readTime} read</span>
            </div>
            <button className="flex items-center gap-2 hover:text-[--urasawa-teal] transition-colors">
              <Heart className="w-4 h-4" />
              <span className="font-bold">Save</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[--urasawa-purple] transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="font-bold">Share</span>
            </button>
          </div>

          <RainbowDivider />
        </motion.div>

        {/* Story Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="prose prose-lg max-w-none"
        >
          <div className="bg-white manga-card p-12 relative overflow-hidden">
            {/* Halftone texture */}
            <div className="absolute inset-0 opacity-3 halftone pointer-events-none" />
            
            {/* Content */}
            <div className="relative space-y-6 text-[--urasawa-ink] leading-relaxed">
              {story.content.split('\n\n').map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={paragraph.trim() === '' ? 'h-4' : ''}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Decorative corner */}
            <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-l-[60px] opacity-30" 
              style={{
                borderBottomColor: 'var(--urasawa-teal)',
                borderLeftColor: 'transparent',
              }}
            />
          </div>
        </motion.article>

        {/* Author Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-white manga-card"
        >
          <div className="flex items-start gap-4">
            <BookOpen className="w-8 h-8 text-[--urasawa-purple] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-[--urasawa-black] mb-4">Author's Note</h3>
              <p className="text-[--urasawa-ink] leading-relaxed mb-4">
                Thank you for reading "{story.title}". This story explores themes of {story.category.toLowerCase()}, 
                reality, and the human condition in an increasingly surreal world.
              </p>
              <p className="text-sm text-[--urasawa-gray-dark]">
                Want more stories like this? Check out my published collections or join the newsletter for exclusive content.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap gap-4 justify-center"
        >
          <Link
            to="/books"
            className="px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm transition-all hover:scale-105"
            style={{
              borderColor: 'var(--urasawa-teal)',
              color: 'var(--urasawa-teal)',
              background: 'white',
            }}
          >
            <BookOpen className="w-4 h-4 inline-block mr-2 mb-1" />
            Explore Books
          </Link>
          <Link
            to="/newsletter"
            className="px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm text-white transition-all hover:scale-105"
            style={{
              borderColor: 'var(--urasawa-purple)',
              background: 'linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)',
            }}
          >
            Subscribe to Newsletter
          </Link>
        </motion.div>
      </section>

      {/* Decorative elements */}
      <motion.div 
        className="fixed top-1/3 right-8 opacity-15 pointer-events-none hidden lg:block"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="#9B89B3" strokeWidth="3" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#7AB8B0" strokeWidth="2" />
          <rect x="35" y="35" width="30" height="30" fill="none" stroke="#E8967D" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
}