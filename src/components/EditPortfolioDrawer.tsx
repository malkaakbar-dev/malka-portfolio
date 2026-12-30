import {useEffect, useState} from 'react';
import {RotateCcw, Save, X} from 'lucide-react';
import {INITIAL_PROJECTS} from '../data/portfolioData';
import type {AchievementItem, SocialLinks} from '../types';

export type DrawerTab = 'socials' | 'projects' | 'achievement';

interface EditPortfolioDrawerProps {
  isOpen: boolean;
  initialTab: DrawerTab;
  initialProjectId?: string;
  socials: SocialLinks;
  projectLinks: Record<string, {liveDemoUrl: string; githubUrl: string}>;
  onClose: () => void;
  onSaveSocials: (next: SocialLinks) => void;
  onSaveProjectLink: (projectId: string, liveDemoUrl: string, githubUrl: string) => void;
  onAddAchievement: (item: Omit<AchievementItem, 'id'>) => void;
  onResetDefaults: () => void;
}

export function EditPortfolioDrawer({
  isOpen,
  initialTab,
  initialProjectId,
  socials,
  projectLinks,
  onClose,
  onSaveSocials,
  onSaveProjectLink,
  onAddAchievement,
  onResetDefaults,
}: EditPortfolioDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [socialDraft, setSocialDraft] = useState<SocialLinks>(socials);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProjectId || INITIAL_PROJECTS[0].id
  );
  const [demoDraft, setDemoDraft] = useState('');
  const [githubDraft, setGithubDraft] = useState('');

  const [achKind, setAchKind] = useState<AchievementItem['kind']>('Certification');
  const [achTitle, setAchTitle] = useState('');
  const [achOrg, setAchOrg] = useState('');
  const [achTime, setAchTime] = useState('');
  const [achSummary, setAchSummary] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setTab(initialTab);
    setSocialDraft(socials);
    const targetId = initialProjectId || INITIAL_PROJECTS[0].id;
    setSelectedProjectId(targetId);
    setDemoDraft(projectLinks[targetId]?.liveDemoUrl ?? '');
    setGithubDraft(projectLinks[targetId]?.githubUrl ?? '');
    setNotice('');
  }, [isOpen, initialTab, initialProjectId, socials, projectLinks]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleProjectSelect = (id: string) => {
    setSelectedProjectId(id);
    setDemoDraft(projectLinks[id]?.liveDemoUrl ?? '');
    setGithubDraft(projectLinks[id]?.githubUrl ?? '');
    setNotice('');
  };

  const submitSocials = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSocials({
      linkedinUrl: socialDraft.linkedinUrl.trim(),
      githubUrl: socialDraft.githubUrl.trim(),
      email: socialDraft.email.trim(),
    });
    setNotice('Profile links saved locally in your browser.');
  };

  const submitProjectLinks = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProjectLink(selectedProjectId, demoDraft.trim(), githubDraft.trim());
    setNotice('Project links updated locally.');
  };

  const submitAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achTitle.trim() || !achSummary.trim()) {
      setNotice('Please provide at least a title and summary.');
      return;
    }
    onAddAchievement({
      kind: achKind,
      title: achTitle.trim(),
      organization: achOrg.trim() || 'Independent',
      timeframe: achTime.trim() || 'Personal Milestone',
      summary: achSummary.trim(),
      isTemplate: false,
    });
    setAchTitle('');
    setAchOrg('');
    setAchTime('');
    setAchSummary('');
    setNotice('Entry added to Experience & Achievements.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit portfolio details"
      className="fixed inset-0 z-50 flex justify-end bg-[#292633]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-white border-l border-[#EAE2F3] shadow-2xl overflow-y-auto p-6 sm:p-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#EAE2F3]">
          <div>
            <p className="text-xs text-[#8C7040] font-medium">Portfolio Customization</p>
            <h3 className="font-editorial text-3xl font-semibold text-[#292633] mt-1">
              Edit Your Details
            </h3>
            <p className="text-xs text-[#5A5568] mt-1.5">
              Changes save automatically in your browser so you can preview authentic content right
              away.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor drawer"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#292633] hover:bg-[#F1ECFA] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-6 flex items-center gap-1 p-1 rounded-xl bg-[#F1ECFA]">
          {(
            [
              {id: 'socials', label: 'Social Links'},
              {id: 'projects', label: 'Project URLs'},
              {id: 'achievement', label: 'Add Milestone'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setNotice('');
              }}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? 'bg-white text-[#292633] shadow-sm'
                  : 'text-[#5A5568] hover:text-[#292633]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {notice && (
          <div className="mt-5 rounded-xl bg-[#FFF8ED] border border-[#EDE2CF] px-4 py-3 text-xs text-[#292633]">
            {notice}
          </div>
        )}

        <div className="mt-6 flex-1">
          {tab === 'socials' && (
            <form onSubmit={submitSocials} className="space-y-4">
              <div>
                <label
                  htmlFor="edit-linkedin"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  LinkedIn Profile URL
                </label>
                <input
                  id="edit-linkedin"
                  type="url"
                  value={socialDraft.linkedinUrl}
                  onChange={(e) =>
                    setSocialDraft((prev) => ({...prev, linkedinUrl: e.target.value}))
                  }
                  placeholder="https://linkedin.com/in/your-profile"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-github"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  GitHub Profile URL
                </label>
                <input
                  id="edit-github"
                  type="url"
                  value={socialDraft.githubUrl}
                  onChange={(e) =>
                    setSocialDraft((prev) => ({...prev, githubUrl: e.target.value}))
                  }
                  placeholder="https://github.com/your-username"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-email"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={socialDraft.email}
                  onChange={(e) => setSocialDraft((prev) => ({...prev, email: e.target.value}))}
                  placeholder="your.email@example.com"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <button
                type="submit"
                className="btn-luxe w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer mt-2"
              >
                <Save className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
                Save Profile Links
              </button>
            </form>
          )}

          {tab === 'projects' && (
            <form onSubmit={submitProjectLinks} className="space-y-4">
              <div>
                <label
                  htmlFor="edit-project-select"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  Select Project
                </label>
                <select
                  id="edit-project-select"
                  value={selectedProjectId}
                  onChange={(e) => handleProjectSelect(e.target.value)}
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                >
                  {INITIAL_PROJECTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.index}. {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-demo-url"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  Live Demo URL
                </label>
                <input
                  id="edit-demo-url"
                  type="url"
                  value={demoDraft}
                  onChange={(e) => setDemoDraft(e.target.value)}
                  placeholder="https://your-live-demo.com"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-repo-url"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  GitHub Repository URL
                </label>
                <input
                  id="edit-repo-url"
                  type="url"
                  value={githubDraft}
                  onChange={(e) => setGithubDraft(e.target.value)}
                  placeholder="https://github.com/username/repository"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <button
                type="submit"
                className="btn-luxe w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer mt-2"
              >
                <Save className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
                Save Project URLs
              </button>
            </form>
          )}

          {tab === 'achievement' && (
            <form onSubmit={submitAchievement} className="space-y-4">
              <div>
                <label
                  htmlFor="ach-kind"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  Category
                </label>
                <select
                  id="ach-kind"
                  value={achKind}
                  onChange={(e) => setAchKind(e.target.value as AchievementItem['kind'])}
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                >
                  <option value="Certification">Certification</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Achievement">Achievement</option>
                  <option value="Learning Experience">Learning Experience</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="ach-title"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  Title
                </label>
                <input
                  id="ach-title"
                  type="text"
                  value={achTitle}
                  onChange={(e) => setAchTitle(e.target.value)}
                  placeholder="e.g., Responsive Web Design Course"
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ach-org"
                    className="block text-xs font-medium text-[#292633] mb-1.5"
                  >
                    Organization
                  </label>
                  <input
                    id="ach-org"
                    type="text"
                    value={achOrg}
                    onChange={(e) => setAchOrg(e.target.value)}
                    placeholder="Institution or platform"
                    className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ach-time"
                    className="block text-xs font-medium text-[#292633] mb-1.5"
                  >
                    Date / Year (optional)
                  </label>
                  <input
                    id="ach-time"
                    type="text"
                    value={achTime}
                    onChange={(e) => setAchTime(e.target.value)}
                    placeholder="e.g., 2026"
                    className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ach-summary"
                  className="block text-xs font-medium text-[#292633] mb-1.5"
                >
                  Short Description
                </label>
                <textarea
                  id="ach-summary"
                  rows={3}
                  value={achSummary}
                  onChange={(e) => setAchSummary(e.target.value)}
                  placeholder="Briefly describe what you learned or achieved."
                  className="w-full rounded-xl px-4 py-2.5 text-sm bg-[#FFF8ED]/50 border border-[#E6DDF5] text-[#292633] focus:bg-white focus:border-[#8C7040]"
                />
              </div>

              <button
                type="submit"
                className="btn-luxe w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#292633] text-white text-sm font-medium hover:bg-[#3A3548] cursor-pointer mt-2"
              >
                <Save className="w-4 h-4 text-[#D6C19A]" aria-hidden="true" />
                Add Entry
              </button>
            </form>
          )}
        </div>

        <div className="pt-6 mt-8 border-t border-[#EAE2F3] flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              setNotice('Portfolio reset to editable defaults.');
            }}
            className="inline-flex items-center gap-1.5 text-xs text-[#5A5568] hover:text-[#292633] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset local edits
          </button>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-[#292633] hover:text-[#8C7040] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
