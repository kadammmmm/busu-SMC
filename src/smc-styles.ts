import { css } from "lit";

export const smcStyles = css`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap");

  :host {
    --bg0: #0a0e17;
    --bg1: #111827;
    --bg2: #1a2236;
    --bg2h: #1e2a42;
    --bg3: #0f1729;
    --bd: #1e3a5f;
    --bds: #162340;
    --t1: #e8edf5;
    --t2: #8899b4;
    --t3: #5a6b85;
    --ac: #3b82f6;
    --ach: #2563eb;
    --acg: rgba(59, 130, 246, 0.15);
    --ok: #10b981;
    --okb: rgba(16, 185, 129, 0.1);
    --wn: #f59e0b;
    --wnb: rgba(245, 158, 11, 0.1);
    --ng: #ef4444;
    --ngb: rgba(239, 68, 68, 0.1);
    --pp: #8b5cf6;
    --ppb: rgba(139, 92, 246, 0.1);
    --ppg: rgba(139, 92, 246, 0.15);
    --ff: "DM Sans", -apple-system, sans-serif;
    --fm: "JetBrains Mono", monospace;
    --r: 8px;
    --rl: 12px;
    --tr: 150ms cubic-bezier(0.4, 0, 0.2, 1);

    display: block;
    font-family: var(--ff);
    background: var(--bg0);
    color: var(--t1);
    line-height: 1.5;
    height: 100%;
    width: 100%;
    -webkit-font-smoothing: antialiased;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .app {
    display: flex;
    height: 100%;
    overflow: hidden;
  }

  /* Sidebar */
  .sb {
    width: 240px;
    min-width: 240px;
    background: var(--bg1);
    border-right: 1px solid var(--bds);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  }
  .logo {
    padding: 20px 20px 16px;
    border-bottom: 1px solid var(--bds);
  }
  .logo h1 {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .logo .la {
    color: var(--ac);
  }
  .logo .ls {
    font-size: 11px;
    color: var(--t3);
    margin-top: 2px;
    font-weight: 400;
  }
  .nav {
    padding: 12px 10px;
    flex: 1;
  }
  .nl {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--t3);
    padding: 8px 10px 4px;
    margin-top: 8px;
  }
  .ni {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 12px;
    border-radius: var(--r);
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    color: var(--t2);
    transition: all var(--tr);
    user-select: none;
  }
  .ni:hover {
    background: var(--bg2);
    color: var(--t1);
  }
  .ni.a {
    background: var(--acg);
    color: var(--ac);
  }
  .ni.ap {
    background: var(--ppg);
    color: var(--pp);
  }
  .nb {
    margin-left: auto;
    background: var(--ng);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    padding: 1px 6px;
    border-radius: 10px;
    min-width: 18px;
    text-align: center;
  }
  .npb {
    margin-left: auto;
    background: var(--pp);
    color: #fff;
    font-size: 9px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .sf {
    padding: 12px 10px;
    border-top: 1px solid var(--bds);
  }

  /* Main */
  .mn {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .hd {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 24px;
    background: var(--bg1);
    border-bottom: 1px solid var(--bds);
    min-height: 56px;
  }
  .hd h2 {
    font-size: 16px;
    font-weight: 600;
  }
  .ct {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
  }

  /* Connection bar */
  .conn-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    font-size: 11px;
    font-weight: 600;
  }
  .conn-bar.demo {
    background: var(--wnb);
    color: var(--wn);
  }
  .conn-bar.live {
    background: var(--okb);
    color: var(--ok);
  }
  .sd {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
  }
  .sd.pulse {
    animation: pulse 2s infinite;
  }
  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  /* Cards */
  .cd {
    background: var(--bg2);
    border: 1px solid var(--bds);
    border-radius: var(--rl);
    padding: 20px;
    margin-bottom: 16px;
    transition: border-color var(--tr);
  }
  .cd:hover {
    border-color: var(--bd);
  }
  .ch {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .ct2 {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border: none;
    border-radius: var(--r);
    font-size: 12px;
    font-weight: 600;
    font-family: var(--ff);
    cursor: pointer;
    transition: all var(--tr);
    user-select: none;
  }
  .bp {
    background: var(--ac);
    color: #fff;
  }
  .bp:hover {
    background: var(--ach);
  }
  .bpp {
    background: var(--pp);
    color: #fff;
  }
  .bpp:hover {
    background: #7c3aed;
  }
  .bg {
    background: transparent;
    color: var(--t2);
    border: 1px solid var(--bds);
  }
  .bg:hover {
    background: var(--bg2);
    color: var(--t1);
    border-color: var(--bd);
  }
  .bd {
    background: var(--ngb);
    color: var(--ng);
  }
  .bd:hover {
    background: var(--ng);
    color: #fff;
  }
  .bs {
    padding: 5px 10px;
    font-size: 11px;
  }

  /* Inputs */
  .inp {
    background: var(--bg3);
    border: 1px solid var(--bds);
    border-radius: var(--r);
    padding: 8px 12px;
    font-size: 13px;
    font-family: var(--ff);
    color: var(--t1);
    width: 100%;
    transition: border-color var(--tr);
    outline: none;
  }
  .inp:focus {
    border-color: var(--ac);
    box-shadow: 0 0 0 2px var(--acg);
  }
  .inp.ip:focus {
    border-color: var(--pp);
    box-shadow: 0 0 0 2px var(--ppg);
  }

  /* Var rows */
  .vr {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: var(--bg3);
    border-radius: var(--r);
    margin-bottom: 8px;
    transition: background var(--tr);
  }
  .vr:hover {
    background: var(--bg2h);
  }
  .vi {
    flex: 1;
    min-width: 0;
  }
  .vn {
    font-size: 13px;
    font-weight: 600;
    font-family: var(--fm);
    color: var(--t1);
  }
  .vd {
    font-size: 11px;
    color: var(--t3);
    margin-top: 2px;
  }
  .vv {
    font-size: 12px;
    font-family: var(--fm);
    color: var(--t2);
    margin-left: 16px;
    margin-right: 12px;
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Toggle */
  .ts {
    position: relative;
    width: 40px;
    height: 22px;
    border-radius: 11px;
    cursor: pointer;
    transition: background var(--tr);
    flex-shrink: 0;
  }
  .ts.off {
    background: #374151;
  }
  .ts.on {
    background: var(--ok);
  }
  .ts.on.dg {
    background: var(--ng);
  }
  .tk {
    position: absolute;
    top: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    transition: left var(--tr);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }
  .ts.off .tk {
    left: 2px;
  }
  .ts.on .tk {
    left: 20px;
  }

  /* Queue grid */
  .qg {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 16px;
  }
  .qc {
    background: var(--bg2);
    border: 1px solid var(--bds);
    border-radius: var(--rl);
    padding: 18px;
    transition: all var(--tr);
    cursor: pointer;
  }
  .qc:hover {
    border-color: var(--ac);
    box-shadow: 0 0 0 1px var(--ac), 0 4px 20px rgba(59, 130, 246, 0.1);
  }
  .qn {
    font-size: 14px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .qb {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 2px 8px;
    border-radius: 4px;
    background: var(--acg);
    color: var(--ac);
  }
  .sg {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    margin-bottom: 14px;
  }
  .qs {
    text-align: center;
    padding: 8px 4px;
    background: var(--bg3);
    border-radius: var(--r);
  }
  .qv {
    font-size: 20px;
    font-weight: 700;
    font-family: var(--fm);
    line-height: 1.2;
  }
  .ql {
    font-size: 10px;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.3px;
    margin-top: 2px;
  }
  .qa {
    display: flex;
    gap: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--bds);
  }
  .qas {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: var(--t2);
  }
  .qad {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .slc {
    height: 4px;
    background: var(--bg3);
    border-radius: 2px;
    overflow: hidden;
    margin-top: 8px;
  }
  .sl {
    height: 100%;
    border-radius: 2px;
    transition: width 0.5s ease;
  }

  /* Cockpit summary */
  .cs {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
    margin-bottom: 24px;
  }
  .cm {
    background: var(--bg2);
    border: 1px solid var(--bds);
    border-radius: var(--rl);
    padding: 16px;
    text-align: center;
  }
  .cmv {
    font-size: 28px;
    font-weight: 700;
    font-family: var(--fm);
    line-height: 1;
  }
  .cml {
    font-size: 11px;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-top: 6px;
  }

  /* Tabs */
  .tb {
    display: flex;
    gap: 2px;
    background: var(--bg3);
    padding: 3px;
    border-radius: var(--r);
    margin-bottom: 20px;
  }
  .ti {
    flex: 1;
    text-align: center;
    padding: 7px 12px;
    font-size: 12px;
    font-weight: 600;
    color: var(--t3);
    border-radius: 6px;
    cursor: pointer;
    transition: all var(--tr);
    user-select: none;
  }
  .ti:hover {
    color: var(--t2);
  }
  .ti.a {
    background: var(--bg2);
    color: var(--t1);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }

  /* Form elements */
  .fl {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 6px;
  }
  .fh {
    font-size: 11px;
    color: var(--t3);
    margin-top: 4px;
  }

  /* Setup mode */
  .shb {
    background: linear-gradient(
      135deg,
      rgba(139, 92, 246, 0.15),
      rgba(59, 130, 246, 0.1)
    );
    border: 1px solid rgba(139, 92, 246, 0.3);
    border-radius: var(--rl);
    padding: 20px;
    margin-bottom: 20px;
  }
  .shb h3 {
    color: var(--pp);
    font-size: 15px;
    margin-bottom: 4px;
  }
  .shb p {
    color: var(--t2);
    font-size: 12px;
    margin: 0;
  }

  /* Bulk preview items */
  .bpi {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    background: var(--bg3);
    border-radius: var(--r);
    margin-bottom: 6px;
    font-size: 12px;
  }
  .bpn {
    font-family: var(--fm);
    font-weight: 600;
    color: var(--t1);
    flex: 1;
  }
  .bpt {
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
  }
  .bpt.bo {
    background: var(--okb);
    color: var(--ok);
  }
  .bpt.st {
    background: var(--acg);
    color: var(--ac);
  }
  .bct {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 4px;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  .bct.DR {
    background: var(--ngb);
    color: var(--ng);
  }
  .bct.FEAT {
    background: var(--okb);
    color: var(--ok);
  }
  .bct.MSG {
    background: var(--wnb);
    color: var(--wn);
  }
  .bct.ROUTE {
    background: var(--acg);
    color: var(--ac);
  }

  /* Checkbox */
  .cb {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 0;
    cursor: pointer;
    user-select: none;
  }
  .cbx {
    width: 18px;
    height: 18px;
    border: 2px solid var(--bd);
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all var(--tr);
  }
  .cbx.ck {
    background: var(--pp);
    border-color: var(--pp);
  }
  .cbl {
    font-size: 13px;
  }
  .cbs {
    font-size: 11px;
    color: var(--t3);
  }

  /* Toast */
  .tc {
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .tt {
    background: var(--bg2);
    border: 1px solid var(--bd);
    border-radius: var(--r);
    padding: 12px 16px;
    font-size: 13px;
    display: flex;
    align-items: center;
    gap: 8px;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
    animation: slideIn 0.3s ease;
    min-width: 280px;
  }
  .tt.s {
    border-left: 3px solid var(--ok);
  }
  .tt.e {
    border-left: 3px solid var(--ng);
  }
  .tt.w {
    border-left: 3px solid var(--wn);
  }
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  /* Modal */
  .mo {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 999;
  }
  .md {
    background: var(--bg2);
    border: 1px solid var(--bd);
    border-radius: var(--rl);
    padding: 24px;
    max-width: 560px;
    width: 90%;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
    max-height: 85vh;
    overflow-y: auto;
  }
  .md h3 {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .md p {
    font-size: 13px;
    color: var(--t2);
    margin-bottom: 20px;
  }
  .ma {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }

  /* Section title */
  .st2 {
    font-size: 13px;
    font-weight: 600;
    color: var(--t3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* Business hours */
  .bdr {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid var(--bds);
  }
  .bdr:last-child {
    border-bottom: none;
  }
  .bdl {
    width: 90px;
    font-size: 13px;
    font-weight: 600;
  }
  .bdt {
    font-size: 13px;
    font-family: var(--fm);
    color: var(--t2);
  }
  .bst {
    margin-left: auto;
    font-size: 11px;
    font-weight: 600;
    padding: 2px 10px;
    border-radius: 4px;
  }
  .bst.op {
    background: var(--okb);
    color: var(--ok);
  }
  .bst.cl {
    background: var(--ngb);
    color: var(--ng);
  }
  .hi {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    background: var(--bg3);
    border-radius: var(--r);
    margin-bottom: 6px;
    font-size: 13px;
  }
  .hd2 {
    font-family: var(--fm);
    font-size: 12px;
    color: var(--t3);
  }
`;
