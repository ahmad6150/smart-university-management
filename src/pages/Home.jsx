import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStudents } from '../context/StudentContext';
import { BarChart, Edit, Search, Database, FileText, Moon } from 'lucide-react';
import './Home.css';

export default function Home() {
  const { stats, students } = useStudents();

  useEffect(() => { document.title = 'EduTrack Pro'; }, []);

  

  const concepts = [
    ['useState', 'Form state, filters, modal toggles, view mode, search query'],
    ['useEffect', 'localStorage sync, document.title, scroll listeners'],
    ['useContext', 'Theme, toast system, global student data store'],
    ['useCallback', 'Memoized add/update/delete to prevent child re-renders'],
    ['useMemo', 'Filtered and sorted student arrays derived from state'],
    ['React Router v6', 'BrowserRouter, Routes, NavLink, useNavigate, useParams'],
    ['Controlled Forms', 'Every input bound to state, multi-step wizard with validation'],
    ['Context API', 'createContext, Provider pattern, multi-context composition'],
  ];
  
  return (
    <main className="home">

      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-layout">
            <div className="hero-left anim-2">
              <h1 className="hero-h1">Manage Students Smarter</h1>
              <p className="hero-p">Manage students, attendance, courses, fees, reports, and academic workflows from one intelligent platform.</p>
              <div className="hero-cta">
                <Link to="/students/new" className="btn btn-primary btn-lg">Get Started</Link>
              </div>
            </div>
            {/* single-column hero */}
          </div>
        </div>
      </section>

      {/* Mission & Vision cards */}
      <section className="section mission-vision">
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card anim-2">
              <h3 className="mv-title">Our Mission</h3>
              <p className="mv-desc">To empower educators with an intuitive student management platform that streamlines administrative work, improves student outcomes, and supports data-driven decisions.</p>
            </div>
            <div className="mv-card anim-3">
              <h3 className="mv-title">Our Vision</h3>
              <p className="mv-desc">To be the trusted academic operations hub for institutions worldwide — making every school more efficient, equitable, and insightful.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights removed */}

      

      {/* CTA */}
      <section className="section section-cta">
        <div className="container">
          <div className="cta-box">
            <div className="cta-glow" />
            <h2 className="cta-h2">Ready to explore?</h2>
            <p className="cta-p">Dive into the dashboard or add your first student record.</p>
            <div className="cta-btns">
              <Link to="/students/new" className="btn btn-primary btn-lg">+ Add First Student</Link>
              <Link to="/dashboard" className="btn btn-outline btn-lg">View Dashboard</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
