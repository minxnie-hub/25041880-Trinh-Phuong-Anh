import Link from "next/link";
import { ArrowDown, BrainCircuit, Camera, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import assignmentsData from "@/data/assignments.json";
import profileData from "@/data/profile.json";
import conclusionData from "@/data/conclusion.json";
import type { Assignment, Profile } from "@/lib/types";
import { asset } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import AssignmentCard from "@/components/AssignmentCard";

const assignments = assignmentsData as Assignment[];
const profile = profileData as Profile;
const conclusion = conclusionData as { title: string; text: string }[];

export default function Home() {
  return (
    <main>
      <div className="page-grid" aria-hidden="true" />
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero__kicker" data-reveal>
          <span>SPRACHE</span><i /><span>TECHNIK</span><i /><span>ETHIK</span>
        </div>
        <h1 data-reveal>
          <span>Digital Portfolio</span>
          Trình Phương Anh
        </h1>
        <p className="hero__lead" data-reveal>{profile.introduction}</p>
        <div className="hero__actions" data-reveal>
          <Link className="primary-button" href="#bai-tap">Khám phá 6 bài tập <ArrowDown size={18} /></Link>
          <Link className="ghost-button" href="#gioi-thieu">Hồ sơ cá nhân</Link>
        </div>

        <div className="hero-film" data-reveal>
          <div className="hero-film__perforation hero-film__perforation--top" aria-hidden="true" />
          <figure className="hero-film__photo">
            <img src={asset("/assets/phuong-anh.jpg")} alt="Ảnh chân dung Trình Phương Anh" data-parallax />
          </figure>
          <div className="hero-film__caption">
            <span>FRAME 25A</span>
            <strong>{profile.faculty}</strong>
            <span>ISO 400 · ULIS</span>
          </div>
          <div className="hero-film__perforation hero-film__perforation--bottom" aria-hidden="true" />
        </div>

        <div className="hero__quote" data-reveal>
          <blockquote lang="de">„{profile.quote}“</blockquote>
          <p>{profile.quoteMeaning}</p>
        </div>
      </section>

      <section className="profile-section" id="gioi-thieu">
        <div className="section-label" data-reveal><span>01</span><p>GIỚI THIỆU</p></div>
        <div className="profile-layout">
          <div className="profile-copy" data-reveal>
            <p className="eyebrow">ERSTES STUDIENJAHR · ULIS</p>
            <h2>Ngôn ngữ Đức gặp gỡ tư duy số.</h2>
            <p>{profile.future}</p>
            <dl className="identity-list">
              <div><dt>MSSV</dt><dd>{profile.studentId}</dd></div>
              <div><dt>Lớp</dt><dd>{profile.className}</dd></div>
              <div><dt>Đơn vị</dt><dd>{profile.school}</dd></div>
            </dl>
          </div>

          <div className="profile-panels">
            <article className="profile-panel profile-panel--film" data-reveal>
              <Camera size={27} />
              <span>SỞ THÍCH</span>
              <ul>{profile.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
            </article>
            <article className="profile-panel profile-panel--ai" data-reveal>
              <BrainCircuit size={29} />
              <span>MỤC TIÊU</span>
              <ol>{profile.goals.map((goal, index) => <li key={goal}><b>0{index + 1}</b>{goal}</li>)}</ol>
            </article>
          </div>
        </div>
      </section>

      <section className="projects-section" id="bai-tap" data-project-section>
        <div className="projects-rail" data-project-rail>
          <div className="section-label"><span>02</span><p>DỰ ÁN</p></div>
          <p className="eyebrow">SIX LEARNING FILES</p>
          <h2>6 bài tập, một hành trình học tập số.</h2>
          <p>Nội dung, bảng biểu và ảnh minh chứng được giữ theo đúng thứ tự xuất hiện trong các tệp nguồn.</p>
          <div className="rail-mark" aria-hidden="true"><Sparkles /><span>2026</span></div>
        </div>
        <div className="assignment-list">
          {assignments.map((assignment) => <AssignmentCard assignment={assignment} key={assignment.slug} />)}
        </div>
      </section>

      <section className="closing-section">
        <div className="section-label" data-reveal><span>03</span><p>TỔNG KẾT</p></div>
        <div className="closing-grid">
          <div className="closing-heading" data-reveal>
            <p className="eyebrow">DIGITAL STUDY ARCHIVE</p>
            <h2>Tổng kết hành trình.</h2>
          </div>
          <div className="closing-cards">
            {conclusion.map((item, index) => (
              <article key={item.title} data-reveal>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer" id="lien-he">
        <div className="footer-logo" data-reveal>
          <img src={asset("/assets/ulis-logo.png")} alt="Logo ULIS" />
          <div><span>TRÌNH PHƯƠNG ANH</span><strong>Let&apos;s keep learning.</strong></div>
        </div>
        <address data-reveal>
          <a href={`mailto:${profile.email}`}><Mail size={18} />{profile.email}</a>
          <a href={`tel:${profile.phone}`}><Phone size={18} />{profile.phone}</a>
          <span><MapPin size={18} />{profile.address}</span>
        </address>
        <p className="copyright">Portfolio học phần Nhập môn Công nghệ số &amp; Ứng dụng Trí tuệ nhân tạo · 2026</p>
      </footer>
    </main>
  );
}
