import {childrenOf,findKnowledge} from "@/lib/ink/content";
import Glyph from "./glyph";
import {shortTitles} from "./map-layout";

type Props = {
 course: string;
 expanded: string | null;
 onExpand: (id: string | null) => void;
 onOpen: (id: string, keyboard: boolean) => void;
};

export default function NarrowCourseMap({course, expanded, onExpand, onOpen}: Props) {
 const root = findKnowledge(course);
 const chapters = childrenOf(course);
 return (
  <section className="narrow-course-map" data-node={course} tabIndex={-1} aria-label={`${root.zh}全课知识图谱`}>
   <ul className="course-branches">
    {chapters.map(chapter => {
     const opened = expanded === chapter.id;
     const groups = childrenOf(chapter.id);
     return (
      <li key={chapter.id} className={opened ? "course-branch is-open" : "course-branch"}>
       <button
        className="course-branch-title"
        data-node={chapter.id}
        aria-label={`${chapter.zh}，${chapter.title}`}
        aria-expanded={opened}
        aria-controls={`chapter-branches-${chapter.id}`}
        onClick={() => onExpand(opened ? null : chapter.id)}
       >
        <span className="course-branch-zh">{chapter.zh}</span>
        <span className="course-branch-en" lang="en">{shortTitles[chapter.id]??chapter.title}</span>
        <span className="course-branch-chevron" aria-hidden="true" />
       </button>
       <div id={`chapter-branches-${chapter.id}`} className="course-branch-panel" hidden={!opened}>
        <ul className="course-subbranches">
         {groups.map(group => (
          <li key={group.id}>
           <button data-node={group.id} onClick={event => onOpen(group.id, event.detail === 0)}>
            <span>{group.zh}</span>
            <span className="course-branch-en" lang="en">{group.title}</span>
           </button>
          </li>
         ))}
        </ul>
        <button className="course-branch-open-map" onClick={event => onOpen(chapter.id, event.detail === 0)}>
         查看本章图谱 <Glyph name="arrow" size={14} />
        </button>
       </div>
      </li>
     );
    })}
   </ul>
   <div className="course-branch-footer"><span>{chapters.length} 个主题</span><span>实线表示知识归属</span></div>
  </section>
 );
}
