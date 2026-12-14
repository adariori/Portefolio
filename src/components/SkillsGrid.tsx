import { motion } from 'motion/react';
import { SKILLS } from '../data';
import type { Skill } from '../types';
import { useLanguage } from '../i18n';
import {
  Layout, Palette, Braces, Server, Boxes, Atom, Wind, Layers, Database,
  Webhook, KeyRound, GitBranch, Github, Terminal, Container, Code,
  FileCode2, Coffee, Cpu, FlaskConical, Workflow, Rocket,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
  Layout, Palette, Braces, Server, Boxes, Atom, Wind, Layers, Database,
  Webhook, KeyRound, GitBranch, Github, Terminal, Container, Code,
  FileCode2, Coffee, Cpu, FlaskConical, Workflow, Rocket,
};

// 4 groups, no proficiency dots: the level is not the story, the stack is.
const GROUPS: { key: string; cats: Skill['category'][] }[] = [
  { key: 'frontend', cats: ['frontend'] },
  { key: 'backend', cats: ['backend'] },
  { key: 'tools', cats: ['tools'] },
  { key: 'languages', cats: ['languages', 'notions'] },
];

export default function SkillsGrid() {
  const { lang, t } = useLanguage();

  return (
    <section id="competences" className="scroll-mt-24 py-24 md:py-40">
      <div className="mb-12 flex items-center justify-between">
        <h2 className="type-h2 text-text">{t.sections.skills}</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group, gi) => {
          const skills = SKILLS.filter((s) => group.cats.includes(s.category));
          const hasNotions = group.cats.includes('notions');
          return (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: gi * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="mb-5 font-display text-base font-bold uppercase tracking-wide text-text">
                {t.skillCategories[group.key as keyof typeof t.skillCategories]}
              </h3>
              <ul className="flex flex-col gap-2">
                {skills.map((skill) => {
                  const Icon = ICONS[skill.icon || ''] || Code;
                  const isNotion = skill.category === 'notions';
                  return (
                    <li key={skill.name.en}>
                      <span className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-[180ms] hover:-translate-y-0.5 hover:border hover:border-accent/40 hover:bg-surface-2">
                        <Icon aria-hidden size={16} className="shrink-0 text-dim transition-colors group-hover:text-accent" />
                        <span className="text-sm text-dim transition-colors group-hover:text-text">
                          {skill.name[lang]}
                        </span>
                        {isNotion && (
                          <span className="ml-auto font-mono text-[9px] uppercase tracking-wide text-dim/60">
                            ✦
                          </span>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {hasNotions && (
                <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-wide text-dim/70">
                  {t.skillCategories.notions}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
