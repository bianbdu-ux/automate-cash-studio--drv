import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import { SkillSpec } from '../types/studio';

interface SkillsSectionProps {
  skills: SkillSpec[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(skills[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSkill = skills.find((s) => s.id === selectedSkillId) || skills[0];

  const handleCopySkill = async (skill: SkillSpec) => {
    try {
      await navigator.clipboard.writeText(skill.markdownContent);
      setCopiedId(skill.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const handleDownloadSkill = (skill: SkillSpec) => {
    const blob = new Blob([skill.markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${skill.slug}-SKILL.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAllSkills = () => {
    const combined = skills
      .map((s) => `# FILE: ${s.filePath}\n\n${s.markdownContent}`)
      .join('\n\n================================================================================\n\n');
    const blob = new Blob([combined], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deriv-dark-channels-skills-bundle.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="skills" className="py-12 border-b border-slate-800/80">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs text-slate-400 mb-2">
            Etapa 01 · Biblioteca Modular de Conhecimento Operacional
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            01. Skills de Viralização Validada, Experts IA &amp; Funil Deriv API
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Cada Skill abaixo é um arquivo <code className="text-slate-200">SKILL.md</code> estruturado que é injetado
            diretamente nos nós do LangGraph. Elas codificam os gatilhos de retenção de 0–3s, a proteção contra
            shadowban financeiro e o mecanismo de LTV recorrente via API oficial da Deriv.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadAllSkills}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 bg-[#121824] border border-slate-700/80 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Baixar Pacote Completo de Skills (.md)
        </button>
      </div>

      {/* Seletor de Skills (Botões funcionais single-line) */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#121824] border border-slate-800/90 rounded-xl mb-8">
        {skills.map((skill, idx) => {
          const isActive = skill.id === activeSkill.id;
          return (
            <button
              key={skill.id}
              type="button"
              onClick={() => setSelectedSkillId(skill.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`}
            >
              0{idx + 1}. {skill.slug}
            </button>
          );
        })}
      </div>

      {/* Painel da Skill Selecionada (Single-elevation, sem cards aninhados) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#121824] border border-slate-800/80 rounded-xl p-6 sm:p-8">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-mono">
              <span>{activeSkill.filePath}</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-50">{activeSkill.title}</h3>
            <p className="text-xs text-slate-400 mt-1">{activeSkill.category}</p>
            <p className="text-sm text-slate-300 mt-3 leading-relaxed">{activeSkill.summary}</p>
          </div>

          <div className="pt-5 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold text-slate-100 mb-3">
              Gatilhos de Viralização &amp; Retenção Codificados
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {activeSkill.coreTriggers.map((trigger, i) => (
                <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="font-mono text-xs text-rose-400 mt-0.5 tabular-nums">
                    0{i + 1}
                  </span>
                  <span>{trigger}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold text-slate-100 mb-3">
              Checklist de Auditoria do Nó Validador
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {activeSkill.validationChecklist.map((check, i) => (
                <li key={i} className="leading-relaxed">
                  · {check}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <FileCode2 className="w-4 h-4 text-slate-400" />
              <span>Especificação Bruta SKILL.md (Pronta para Agentes &amp; LangGraph)</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopySkill(activeSkill)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === activeSkill.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar SKILL.md
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadSkill(activeSkill)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar .md
              </button>
            </div>
          </div>

          <pre className="text-xs font-mono text-slate-300 bg-[#0B0F17] p-5 rounded-lg overflow-x-auto max-h-[500px] overflow-y-auto leading-relaxed whitespace-pre-wrap">
            {activeSkill.markdownContent}
          </pre>
        </div>
      </div>
    </section>
  );
};
