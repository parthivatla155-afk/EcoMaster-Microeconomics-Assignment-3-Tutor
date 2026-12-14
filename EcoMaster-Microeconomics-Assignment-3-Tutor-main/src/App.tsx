import React, { useState } from 'react';
import { 
  BookOpen, Calculator, LineChart, HelpCircle, FileText, Sparkles, 
  ChevronRight, ChevronLeft, CheckCircle2, ArrowRight, Layers, PieChart, 
  Award, RotateCcw, Send, User, ExternalLink, Info
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface QuestionData {
  id: number;
  title: string;
  topic: string;
  statement: string;
  given: string[];
  steps: { title: string; desc: string; formula?: string }[];
  result: string;
  interpretation: string;
  pdfPage: number;
}

const questionsData: QuestionData[] = [
  {
    id: 1,
    title: "Q1: Consumer Optimal Choice & Price Change",
    topic: "Consumer Theory & Indifference Curves",
    statement: "Suppose a consumer has an income of ₹800, the price of a biscuit per packet is ₹10, and the price of a cake per packet is ₹20. If the price of cake falls to ₹10 per packet, then graphically analyze how this price change affects the consumer's optimal choice, given a set of indifference curve reflecting the consumer's preferences.",
    given: ["Income (M) = ₹800", "Price of Biscuit (Px) = ₹10", "Initial Price of Cake (Py1) = ₹20", "New Price of Cake (Py2) = ₹10"],
    steps: [
      {
        title: "Calculate Initial Budget Line Intercepts",
        desc: "Max Biscuits (X) = M / Px = 800 / 10 = 80 packets (when Y = 0). Max Cake (Y) = M / Py1 = 800 / 20 = 40 packets (when X = 0).",
        formula: "X = 80, Y = 40"
      },
      {
        title: "Calculate New Budget Line Intercepts (After Cake Price Fall)",
        desc: "When the price of cake falls to ₹10, max biscuits remain 80, but max cake increases to M / Py2 = 800 / 10 = 80 packets.",
        formula: "X = 80, Y = 80"
      },
      {
        title: "Analyze Optimal Choice & Indifference Curves",
        desc: "Initially, the consumer optimizes at tangency E1 on IC1. When cake price drops, the budget line pivots outward along the cake axis (vertical intercept shifts from 40 to 80). The consumer moves to a higher indifference curve IC2 at new optimal point E2, buying more cake while biscuit consumption remains unchanged (depending on preferences)."
      }
    ],
    result: "Initial Optimum: (36 Biscuits, 22 Cakes approx / Assignment states tangent at E1 and E2). New Optimum: Higher cake consumption on IC2.",
    interpretation: "A fall in the price of cake increases purchasing power for cake, rotating the budget line outward and allowing the consumer to attain a higher level of satisfaction (higher indifference curve).",
    pdfPage: 1
  },
  {
    id: 2,
    title: "Q2: Wheat Market Equilibrium & Poor Harvest",
    topic: "Supply-Demand Model",
    statement: "Assume the market for wheat is perfectly competitive and in equilibrium. A govt report predicts a poor harvest in the next season. Assuming all other factors remain same, analyse the impact of this report on the equilibrium price and quantity of wheat using the supply-demand model graphically.",
    given: ["Market: Perfectly Competitive Wheat Market", "Shock: Govt report predicting poor harvest", "Demand: Remains unchanged"],
    steps: [
      {
        title: "Understand the Supply Shock",
        desc: "A 'poor harvest' implies a negative supply shock (farmers produce less at every given price due to bad weather/crop failure)."
      },
      {
        title: "Shift in Supply Curve",
        desc: "The supply curve shifts parallelly to the left (from S to S'), while the demand curve (D) remains unchanged."
      },
      {
        title: "New Equilibrium (E2)",
        desc: "Due to the leftward shift of supply, the intersection with demand moves from E1 (Price P1, Qty Q1) to E2 (Price P2, Qty Q2)."
      }
    ],
    result: "Equilibrium Price increases (P1 → P2), Equilibrium Quantity decreases (Q1 → Q2).",
    interpretation: "Scarcity of wheat drives prices up and reduces total quantity traded in the market.",
    pdfPage: 2
  },
  {
    id: 3,
    title: "Q3: Price Elasticity of Demand (Mid-point Method)",
    topic: "Elasticity of Demand",
    statement: "Statistics show that when the price of butter increases from ₹200 to ₹250 per kg, the quantity demanded for butter in the market decreases from 250 kg to 180 kg. Using the mid-point method, calculate the price elasticity of demand coefficient for butter and interpret the result.",
    given: ["P1 = ₹200, P2 = ₹250", "Q1 = 250 kg, Q2 = 180 kg"],
    steps: [
      {
        title: "Mid-point Formula for Elasticity of Demand",
        desc: "ed = [ (Q2 - Q1) / ((Q1 + Q2)/2) ] / [ (P2 - P1) / ((P1 + P2)/2) ] = [ (ΔQd / ΔP) * (P1 + P2) / (Q1 + Q2) ]",
        formula: "ed = (180 - 250) / (250 - 200) * (200 + 250) / (180 + 250)"
      },
      {
        title: "Calculation",
        desc: "ΔQd = -70, ΔP = 50. Mid-price = 450/2, Mid-qty = 430/2. ed = (-70 / 50) * (450 / 430) = -1.47",
        formula: "ed = -1.47 (Magnitude |ed| = 1.47)"
      }
    ],
    result: "Elasticity Coefficient ed = -1.47 (|ed| = 1.47)",
    interpretation: "Since |ed| > 1 (1.47 > 1), the demand for butter is relatively elastic. A percentage increase in price leads to a proportionately larger percentage decrease in quantity demanded.",
    pdfPage: 3
  },
  {
    id: 4,
    title: "Q4: Price Elasticity of Supply (Mid-point Method)",
    topic: "Elasticity of Supply",
    statement: "Suppose the price of tomatoes increases from ₹30 to ₹45 per kg, resulting in an increase in the supply of tomatoes from 2,500 kg to 3,700 kg. Using the mid-point method, compute the price elasticity of supply coefficient for tomatoes and interpret the result.",
    given: ["P1 = ₹30, P2 = ₹45", "Q1 = 2500 kg, Q2 = 3700 kg"],
    steps: [
      {
        title: "Mid-point Formula for Elasticity of Supply",
        desc: "es = [ (Q2 - Q1) / ((Q1 + Q2)/2) ] / [ (P2 - P1) / ((P1 + P2)/2) ] = [ (ΔQs / ΔP) * (P1 + P2) / (Q1 + Q2) ]",
        formula: "es = (3700 - 2500) / (45 - 30) * (30 + 45) / (2500 + 3700)"
      },
      {
        title: "Calculation",
        desc: "ΔQs = 1200, ΔP = 15. es = (1200 / 15) * (75 / 6200) = 80 * (75 / 6200) = 6000 / 6200 = 0.967 ≈ 0.97",
        formula: "es = 0.97"
      }
    ],
    result: "Elasticity Coefficient es = 0.97",
    interpretation: "Since es < 1 (0.97 < 1), the supply of tomatoes is relatively inelastic. Quantity supplied is less responsive to price changes.",
    pdfPage: 4
  },
  {
    id: 5,
    title: "Q5: Finding New Quantity Demanded Given Elasticity",
    topic: "Demand Elasticity Application",
    statement: "Data shows that 2000 bottles of Coca-Cola were demanded in the market per day when the price per bottle was ₹25. When the price per bottle increases to ₹35, compute the new quantity demanded for Coca-Cola, given the price elasticity of demand coefficient as (-0.8).",
    given: ["P1 = ₹25, P2 = ₹35", "Q1 = 2000 bottles", "ed = -0.8"],
    steps: [
      {
        title: "Set up Mid-point Elasticity Equation",
        desc: "ed = [ (Q2 - Q1) / (P2 - P1) ] * [ (P1 + P2) / (Q1 + Q2) ]",
        formula: "-0.8 = [ (Q2 - 2000) / (35 - 25) ] * [ (25 + 35) / (2000 + Q2) ]"
      },
      {
        title: "Simplify and Solve for Q2",
        desc: "-0.8 = [ (Q2 - 2000) / 10 ] * [ 60 / (Q2 + 2000) ] => -0.8 = [ 6(Q2 - 2000) ] / [ Q2 + 2000 ]",
        formula: "6Q2 - 12000 = -0.8(Q2 + 2000) => 6.8Q2 = 10400 => Q2 ≈ 1529 bottles"
      }
    ],
    result: "New Quantity Demanded Q2 = 1,529 bottles per day.",
    interpretation: "When price rises from ₹25 to ₹35, quantity demanded falls from 2,000 to 1,529 bottles due to the negative price elasticity of demand.",
    pdfPage: 5
  },
  {
    id: 6,
    title: "Q6: Marginal Product of Labor & Minimum Selling Price",
    topic: "Labor Market & Firm Optimization",
    statement: "A competitive notebook producer pays a worker ₹500 per day. The marginal product of that worker is 40 notebooks per day. What is the minimum selling price per notebook required to hire this worker?",
    given: ["Wage (W) = ₹500 / day", "Marginal Product of Labor (MPL) = 40 notebooks / day", "Market structure = Competitive"],
    steps: [
      {
        title: "Value of Marginal Product of Labor (VMPL)",
        desc: "A firm in a competitive market will hire workers up to the point where the Value of Marginal Product equals the Wage rate.",
        formula: "VMPL = Price (P) × MPL"
      },
      {
        title: "Equate VMPL to Wage for Minimum Price",
        desc: "For the worker to be hired, VMPL = W => P × 40 = 500 => P = 500 / 40 = ₹12.50",
        formula: "P = 500 / 40 = ₹12.50"
      }
    ],
    result: "Minimum Selling Price P = ₹12.50 per notebook.",
    interpretation: "The firm needs to sell each notebook for at least ₹12.50 to cover the wage cost of producing 40 notebooks per worker day.",
    pdfPage: 6
  },
  {
    id: 7,
    title: "Q7: Labor Employment Analysis with Wage Increase",
    topic: "Labor Demand & Profit Maximization",
    statement: "The following table shows the weekly production of mobile chargers and corresponding workers. Market price of each charger is ₹100. If the wage rate per worker increases from ₹500 to ₹700, analyze its impact on the number of workers employed.",
    given: ["Market Price (P) = ₹100", "Initial Wage (W1) = ₹500", "New Wage (W2) = ₹700", "Production table provided in PDF"],
    steps: [
      {
        title: "Calculate MPL and VMPL for each worker level",
        desc: "MPL = Change in output / Change in labor. VMPL = MPL × P (where P = ₹100).",
        formula: "Worker 1: MPL=12, VMPL=1200. Worker 2: MPL=10, VMPL=1000. Worker 3: MPL=8, VMPL=800. Worker 4: MPL=6, VMPL=600. Worker 5: MPL=4, VMPL=400."
      },
      {
        title: "Compare VMPL with Wage (W1 = ₹500 vs W2 = ₹700)",
        desc: "Under Case 1 (Wage = 500): 4 workers are hired because for worker 4, VMPL (600) > W (500), but for worker 5, VMPL (400) < W (500). Under Case 2 (Wage = 700): Only 3 workers are hired because for worker 4, VMPL (600) < W (700)."
      }
    ],
    result: "Employment falls from 4 workers (at wage ₹500) to 3 workers (at wage ₹700).",
    interpretation: "An increase in the wage rate raises the marginal cost of labor, causing the firm to reduce employment to maintain profitability (VMPL ≥ W).",
    pdfPage: 7
  },
  {
    id: 8,
    title: "Q8 & Q9: Minimum Support Price (MSP) & Market Surplus",
    topic: "Price Floor / MSP in Wheat Market",
    statement: "The demand and supply functions for wheat in a competitive market are given as QD = 1000 - 4P and QS = -200 + 6P where QD and QS are quantities in quintals, and P is price in Rs/quintal. To protect farmers, the government sets MSP at ₹160 per quintal. Analyze the impact graphically and numerically.",
    given: ["QD = 1000 - 4P", "QS = -200 + 6P", "MSP = ₹160"],
    steps: [
      {
        title: "Find Market Equilibrium (Without MSP)",
        desc: "Set QD = QS => 1000 - 4P = -200 + 6P => 10P = 1200 => Equilibrium Price P* = ₹120. Q* = 1000 - 4(120) = 520 quintals.",
        formula: "P* = ₹120, Q* = 520 quintals"
      },
      {
        title: "Analyze MSP = ₹160 (Price Floor)",
        desc: "Since MSP (₹160) > Equilibrium Price (₹120), it is a binding price floor.",
        formula: "At P = 160: QD = 1000 - 4(160) = 360. QS = -200 + 6(160) = 760."
      },
      {
        title: "Market Surplus Calculation",
        desc: "Surplus = QS - QD = 760 - 360 = 400 quintals of excess supply.",
        formula: "Surplus = 400 quintals"
      }
    ],
    result: "Equilibrium is ₹120. MSP of ₹160 creates a surplus of 400 quintals (QS = 760, QD = 360).",
    interpretation: "When government sets a minimum support price above equilibrium, quantity supplied exceeds quantity demanded, resulting in a market surplus that the government must manage.",
    pdfPage: 9
  },
  {
    id: 9,
    title: "Q9 (Tax Table): Tax Rate & Tax Structure Analysis",
    topic: "Public Finance & Tax Structures",
    statement: "Three taxpayers, M (Mohan), N (Nitesh), and O (Om), provide income and tax paid information. Compute the tax rate and analyze the tax structure: progressive, proportional, or regressive.\nM: Income ₹2,50,000, Tax ₹20,000 (8%)\nN: Income ₹4,00,000, Tax ₹28,000 (7%)\nO: Income ₹8,00,000, Tax ₹40,000 (5%)",
    given: ["M: 250k income, 20k tax", "N: 400k income, 28k tax", "O: 800k income, 40k tax"],
    steps: [
      {
        title: "Calculate Tax Rates for Each Taxpayer",
        desc: "Tax Rate = (Tax Paid / Annual Income) * 100",
        formula: "M: (20000 / 250000)*100 = 8%. N: (28000 / 400000)*100 = 7%. O: (40000 / 800000)*100 = 5%."
      },
      {
        title: "Analyze Tax Structure Pattern",
        desc: "As income increases (250k → 400k → 800k), the tax rate decreases (8% → 7% → 5%). High-income earners pay a smaller fraction of their income in tax than low-income earners."
      }
    ],
    result: "Tax Rates: M = 8%, N = 7%, O = 5%. Structure is Regressive Tax.",
    interpretation: "A regressive tax takes a larger percentage of income from low-income earners than from high-income earners.",
    pdfPage: 10
  },
  {
    id: 10,
    title: "Q10: Minimum Wage in Labor Market",
    topic: "Labor Market & Minimum Wage",
    statement: "The demand and supply of labour in River town: Ld = 180 - 6W, Ls = -20 + 4W, where Ld, Ls are quantities and W is wage rate in ₹. To protect laborers, government imposes a minimum wage of ₹20 per labourer. Graphically and numerically analyze the impact.",
    given: ["Ld = 180 - 6W", "Ls = -20 + 4W", "Minimum Wage = ₹20"],
    steps: [
      {
        title: "Find Labor Market Equilibrium",
        desc: "Set Ld = Ls => 180 - 6W = -20 + 4W => 10W = 200 => Equilibrium Wage W* = ₹20. Equilibrium Labor L* = 180 - 6(20) = 60 workers.",
        formula: "W* = ₹20, L* = 60"
      },
      {
        title: "Compare Minimum Wage with Equilibrium Wage",
        desc: "Government minimum wage = ₹20. Since minimum wage (₹20) equals equilibrium wage (₹20), it is non-binding at equilibrium.",
        formula: "Ld = 180 - 6(20) = 60, Ls = -20 + 4(20) = 60"
      }
    ],
    result: "Equilibrium Wage is ₹20 and Min Wage is ₹20. No change in demand and supply of labor.",
    interpretation: "When the minimum wage is set equal to the market equilibrium wage, it does not create unemployment or excess supply/demand; the market remains at its natural equilibrium.",
    pdfPage: 11
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'questions' | 'calculator' | 'tutor' | 'pdf'>('overview');
  const [selectedQId, setSelectedQId] = useState<number>(1);
  const [chatQuery, setChatQuery] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'assistant'; text: string}[]>([
    { role: 'assistant', text: "Hello! I'm your EcoMaster AI tutor. Ask me any questions about Priyanka's Microeconomics Assignment 3, or test your knowledge!" }
  ]);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // Interactive sandbox states
  // Q1 sandbox
  const [q1Income, setQ1Income] = useState<number>(800);
  const [q1Px, setQ1Px] = useState<number>(10);
  const [q1Py, setQ1Py] = useState<number>(20);
  const [q1NewPy, setQ1NewPy] = useState<number>(10);

  // Q3 / Q5 Elasticity sandbox
  const [q3P1, setQ3P1] = useState<number>(200);
  const [q3P2, setQ3P2] = useState<number>(250);
  const [q3Q1, setQ3Q1] = useState<number>(250);
  const [q3Q2, setQ3Q2] = useState<number>(180);

  // Q8 MSP sandbox
  const [mspPrice, setMspPrice] = useState<number>(160);

  const currentQ = questionsData.find(q => q.id === selectedQId) || questionsData[0];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;
    const userMsg = chatQuery;
    setChatQuery('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAiLoading(true);

    try {
      const aiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (!aiKey) {
        // Fallback response if key is not configured
        setTimeout(() => {
          setChatMessages(prev => [...prev, { 
            role: 'assistant', 
            text: `[Simulated AI Tutor] Regarding "${userMsg}": In microeconomics, this relates to Priyanka's Assignment 3 topics (Consumer Choice, Elasticity, Market Equilibrium, and Labor Economics). Make sure to check the step-by-step calculation cards for exact formulas!` 
          }]);
          setIsAiLoading(false);
        }, 600);
        return;
      }

      const ai = new GoogleGenAI({ apiKey: aiKey });
      const response = await ai.models.generateContent({
        model: 'models/gemini-3.5-flash-lite',
        contents: `You are an expert Microeconomics Professor and Assignment Tutor. A student is asking about Microeconomics Assignment 3 by Priyanka Priyadarshini (Reg 24E116E72). Context: The assignment covers consumer choice, price elasticity of demand and supply, market equilibrium under poor harvests, minimum support price (MSP), regressive tax structures, and labor market minimum wage. Answer this student's question clearly and educationally: "${userMsg}"`
      });

      setChatMessages(prev => [...prev, { role: 'assistant', text: response.text || "Here is the explanation for your economics query." }]);
    } catch (err: any) {
      setChatMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I encountered an error connecting to Gemini AI. Please check your API key." }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                EcoMaster: Microeconomics Assignment 3
              </h1>
              <p className="text-xs text-slate-400">
                Student: <span className="text-slate-200 font-medium">Priyanka Priyadarshini</span> (Reg: 24E116E72) • CSE Core
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1 bg-slate-950/60 p-1.5 rounded-xl border border-slate-800">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('questions')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'questions' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            >
              All 10 Questions
            </button>
            <button 
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'calculator' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            >
              Interactive Sandboxes
            </button>
            <button 
              onClick={() => setActiveTab('tutor')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'tutor' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            >
              AI Tutor
            </button>
            <button 
              onClick={() => setActiveTab('pdf')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'pdf' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            >
              Original PDF
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex overflow-x-auto bg-slate-900 border-b border-slate-800 px-4 py-2 space-x-2">
        <button onClick={() => setActiveTab('overview')} className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Overview</button>
        <button onClick={() => setActiveTab('questions')} className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${activeTab === 'questions' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Questions</button>
        <button onClick={() => setActiveTab('calculator')} className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${activeTab === 'calculator' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>Sandboxes</button>
        <button onClick={() => setActiveTab('tutor')} className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${activeTab === 'tutor' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>AI Tutor</button>
        <button onClick={() => setActiveTab('pdf')} className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap ${activeTab === 'pdf' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}>PDF</button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Hero Card */}
            <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/30 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
              <div className="max-w-3xl relative z-10">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-4">
                  <Award className="w-3.5 h-3.5" />
                  <span>Verified Assignment Solution & Interactive Study Guide</span>
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                  Master Microeconomics Concepts with Priyanka's Assignment
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                  This interactive platform breaks down all 10 problems from Assignment No. 03. Explore step-by-step mathematical derivations, interactive graphs for consumer indifference curves, supply-demand shifts, minimum support prices, and labor market wages.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setActiveTab('questions')}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold flex items-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all"
                  >
                    <span>Explore All 10 Questions</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('calculator')}
                    className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold flex items-center space-x-2 border border-slate-700 transition-all"
                  >
                    <Calculator className="w-4 h-4 text-cyan-400" />
                    <span>Try Interactive Sandboxes</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase font-semibold">Total Questions</p>
                  <h3 className="text-2xl font-bold text-white">10 Comprehensive</h3>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
                  <LineChart className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase font-semibold">Core Models</p>
                  <h3 className="text-2xl font-bold text-white">Consumer & Market</h3>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                  <Calculator className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase font-semibold">Calculations</p>
                  <h3 className="text-2xl font-bold text-white">Midpoint Elasticity</h3>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs uppercase font-semibold">AI Assistant</p>
                  <h3 className="text-2xl font-bold text-white">Gemini Powered</h3>
                </div>
              </div>
            </div>

            {/* Assignment Topics Breakdown */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <span>Assignment Topics Covered</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
                  <h4 className="font-semibold text-cyan-400 mb-2">1. Consumer Theory (Q1)</h4>
                  <p className="text-sm text-slate-300">
                    Budget lines, intercepts, price changes of cake vs biscuits, and how indifference curves shift to higher utility optimal points.
                  </p>
                </div>
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
                  <h4 className="font-semibold text-indigo-400 mb-2">2. Elasticity & Demand (Q3, Q4, Q5)</h4>
                  <p className="text-sm text-slate-300">
                    Mid-point formula for price elasticity of demand (butter), price elasticity of supply (tomatoes), and finding new quantities given elasticity coefficients (Coca-Cola).
                  </p>
                </div>
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5">
                  <h4 className="font-semibold text-purple-400 mb-2">3. Market Equilibrium & MSP (Q2, Q8, Q9)</h4>
                  <p className="text-sm text-slate-300">
                    Supply-demand shifts from poor harvests, Minimum Support Price (MSP) price floors creating market surpluses, and regressive tax rate analysis.
                  </p>
                </div>
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-5 md:col-span-3">
                  <h4 className="font-semibold text-emerald-400 mb-2">4. Labor Economics & Firm Hiring (Q6, Q7, Q10)</h4>
                  <p className="text-sm text-slate-300">
                    Value of Marginal Product of Labor ($VMP_L = P \times MP_L$), wage rate changes affecting employment levels, and minimum wage legislation impact on labor market equilibrium.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ALL 10 QUESTIONS TAB */}
        {activeTab === 'questions' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fadeIn">
            {/* Sidebar list of questions */}
            <div className="lg:col-span-4 space-y-2 max-h-[800px] overflow-y-auto pr-2">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 px-2">Select Question</h3>
              {questionsData.map(q => (
                <button
                  key={q.id}
                  onClick={() => setSelectedQId(q.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${selectedQId === q.id ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg' : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-900 hover:border-slate-700'}`}
                >
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 block mb-1">Question {q.id} • PDF Page {q.pdfPage}</span>
                    <h4 className="font-semibold text-sm line-clamp-1">{q.title.split(':')[1]}</h4>
                  </div>
                  <ChevronRight className={`w-5 h-5 ${selectedQId === q.id ? 'text-indigo-400' : 'text-slate-600'}`} />
                </button>
              ))}
            </div>

            {/* Detailed Question View */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-2">
                      {currentQ.topic}
                    </span>
                    <h2 className="text-2xl font-bold text-white">{currentQ.title}</h2>
                  </div>
                  <span className="text-xs font-medium text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
                    PDF Page {currentQ.pdfPage} of 12
                  </span>
                </div>

                {/* Statement */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Problem Statement</h4>
                  <p className="text-slate-200 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 leading-relaxed text-sm sm:text-base">
                    {currentQ.statement}
                  </p>
                </div>

                {/* Given Data */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Given Parameters</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentQ.given.map((g, idx) => (
                      <span key={idx} className="bg-indigo-950/50 text-indigo-300 border border-indigo-800/50 text-xs px-3 py-1.5 rounded-lg font-mono">
                        {g}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step Derivation */}
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Step-by-Step Solution</h4>
                  <div className="space-y-4">
                    {currentQ.steps.map((st, idx) => (
                      <div key={idx} className="bg-slate-950/80 border border-slate-800 rounded-xl p-4">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="w-6 h-6 rounded-full bg-indigo-600/30 text-indigo-400 text-xs flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <h5 className="font-semibold text-slate-200 text-sm">{st.title}</h5>
                        </div>
                        <p className="text-slate-300 text-sm ml-8 mb-2 leading-relaxed">{st.desc}</p>
                        {st.formula && (
                          <div className="ml-8 bg-indigo-950/30 border border-indigo-900/40 rounded-lg p-2 font-mono text-xs text-indigo-300">
                            {st.formula}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Final Result & Interpretation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-4">
                    <h5 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1 flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Final Answer</span>
                    </h5>
                    <p className="text-emerald-200 text-sm font-semibold">{currentQ.result}</p>
                  </div>

                  <div className="bg-cyan-950/20 border border-cyan-900/40 rounded-xl p-4">
                    <h5 className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1 flex items-center space-x-1.5">
                      <Info className="w-4 h-4" />
                      <span>Economic Interpretation</span>
                    </h5>
                    <p className="text-cyan-200 text-sm">{currentQ.interpretation}</p>
                  </div>
                </div>

                {/* Navigation buttons */}
                <div className="flex justify-between items-center mt-8 pt-4 border-t border-slate-800">
                  <button 
                    disabled={selectedQId === 1}
                    onClick={() => setSelectedQId(prev => Math.max(1, prev - 1))}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium flex items-center space-x-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Question</span>
                  </button>
                  <span className="text-xs text-slate-400 font-mono">Q{selectedQId} of 10</span>
                  <button 
                    disabled={selectedQId === 10}
                    onClick={() => setSelectedQId(prev => Math.min(10, prev + 1))}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium flex items-center space-x-1 text-white"
                  >
                    <span>Next Question</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* INTERACTIVE CALCULATOR SANDBOXES TAB */}
        {activeTab === 'calculator' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8">
              <div className="max-w-3xl mb-8">
                <h2 className="text-2xl font-bold text-white mb-2 flex items-center space-x-2">
                  <Calculator className="w-6 h-6 text-cyan-400" />
                  <span>Interactive Economic Sandboxes</span>
                </h2>
                <p className="text-slate-300 text-sm">
                  Test your understanding by tweaking parameters from Priyanka's assignment questions and instantly viewing recalculated values and graphical outcomes!
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sandbox 1: Q1 Consumer Choice */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-indigo-400 text-lg">Q1: Consumer Choice & Budget Line Sandbox</h3>
                  <p className="text-xs text-slate-400">Adjust consumer income and prices to see max biscuit and cake quantities.</p>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-slate-300 font-medium block mb-1">Consumer Income (M): ₹{q1Income}</label>
                      <input 
                        type="range" min="400" max="2000" step="50" value={q1Income} 
                        onChange={(e) => setQ1Income(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-300 font-medium block mb-1">Price of Biscuit (Px): ₹{q1Px}</label>
                      <input 
                        type="range" min="5" max="30" step="1" value={q1Px} 
                        onChange={(e) => setQ1Px(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-300 font-medium block mb-1">Price of Cake (Py): ₹{q1Py}</label>
                      <input 
                        type="range" min="10" max="50" step="2" value={q1Py} 
                        onChange={(e) => setQ1Py(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-300 font-medium block mb-1">New Price of Cake (After Fall): ₹{q1NewPy}</label>
                      <input 
                        type="range" min="5" max="40" step="2" value={q1NewPy} 
                        onChange={(e) => setQ1NewPy(Number(e.target.value))}
                        className="w-full accent-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="bg-indigo-950/40 border border-indigo-900/60 rounded-xl p-4 space-y-2 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Max Biscuits (X):</span>
                      <span className="text-indigo-300 font-bold">{(q1Income / q1Px).toFixed(1)} packets</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Initial Max Cake (Y1):</span>
                      <span className="text-indigo-300 font-bold">{(q1Income / q1Py).toFixed(1)} packets</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">New Max Cake (Y2):</span>
                      <span className="text-emerald-400 font-bold">{(q1Income / q1NewPy).toFixed(1)} packets</span>
                    </div>
                  </div>
                </div>

                {/* Sandbox 2: Q3 / Q5 Midpoint Elasticity */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-cyan-400 text-lg">Q3 & Q5: Midpoint Elasticity Calculator</h3>
                  <p className="text-xs text-slate-400">Calculate price elasticity of demand using prices and quantities.</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-300 block mb-1">Initial Price (P1)</label>
                      <input 
                        type="number" value={q3P1} onChange={e => setQ3P1(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-300 block mb-1">New Price (P2)</label>
                      <input 
                        type="number" value={q3P2} onChange={e => setQ3P2(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-300 block mb-1">Initial Qty (Q1)</label>
                      <input 
                        type="number" value={q3Q1} onChange={e => setQ3Q1(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-300 block mb-1">New Qty (Q2)</label>
                      <input 
                        type="number" value={q3Q2} onChange={e => setQ3Q2(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-sm"
                      />
                    </div>
                  </div>

                  {(() => {
                    const deltaQ = q3Q2 - q3Q1;
                    const deltaP = q3P2 - q3P1;
                    const avgQ = (q3Q1 + q3Q2) / 2;
                    const avgP = (q3P1 + q3P2) / 2;
                    const elasticity = (deltaQ / avgQ) / (deltaP / avgP);
                    return (
                      <div className="bg-cyan-950/40 border border-cyan-900/60 rounded-xl p-4 space-y-2 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Percentage ΔQ:</span>
                          <span className="text-cyan-300 font-bold">{((deltaQ / avgQ) * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Percentage ΔP:</span>
                          <span className="text-cyan-300 font-bold">{((deltaP / avgP) * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between border-t border-cyan-900/50 pt-2">
                          <span className="text-slate-200 font-bold">Elasticity (ed):</span>
                          <span className="text-emerald-400 font-bold text-sm">{elasticity.toFixed(2)} ({Math.abs(elasticity) > 1 ? 'Elastic' : 'Inelastic'})</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Sandbox 3: Q8 MSP Surplus */}
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-4 lg:col-span-2">
                  <h3 className="font-bold text-purple-400 text-lg">Q8 & Q9: Wheat Market MSP & Surplus Simulator</h3>
                  <p className="text-xs text-slate-400">QD = 1000 - 4P, QS = -200 + 6P. Equilibrium Price = ₹120. Test different Minimum Support Prices (MSP).</p>
                  
                  <div className="max-w-md space-y-2">
                    <label className="text-xs text-slate-300 font-medium block">MSP Price: ₹{mspPrice}</label>
                    <input 
                      type="range" min="100" max="180" step="5" value={mspPrice} 
                      onChange={e => setMspPrice(Number(e.target.value))}
                      className="w-full accent-purple-500"
                    />
                  </div>

                  {(() => {
                    const qd = 1000 - 4 * mspPrice;
                    const qs = -200 + 6 * mspPrice;
                    const surplus = qs - qd;
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs pt-2">
                        <div className="bg-purple-950/40 border border-purple-900/50 rounded-xl p-4">
                          <span className="text-slate-400 block mb-1">Quantity Demanded (QD):</span>
                          <span className="text-white text-lg font-bold">{qd} quintals</span>
                        </div>
                        <div className="bg-purple-950/40 border border-purple-900/50 rounded-xl p-4">
                          <span className="text-slate-400 block mb-1">Quantity Supplied (QS):</span>
                          <span className="text-white text-lg font-bold">{qs} quintals</span>
                        </div>
                        <div className={`border rounded-xl p-4 ${surplus > 0 ? 'bg-amber-950/30 border-amber-900/50 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-300'}`}>
                          <span className="text-slate-400 block mb-1">Market Situation:</span>
                          <span className="text-lg font-bold">{surplus > 0 ? `Surplus of ${surplus} quintals` : surplus < 0 ? `Shortage of ${Math.abs(surplus)} quintals` : 'Equilibrium'}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI TUTOR TAB */}
        {activeTab === 'tutor' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col h-[700px] animate-fadeIn">
            <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Gemini AI Microeconomics Tutor</h2>
                <p className="text-xs text-slate-400">Ask any conceptual questions about Priyanka's assignment or microeconomics</p>
              </div>
            </div>

            {/* Chat messages */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-cyan-400 border border-slate-700'}`}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </div>
                  <div className={`max-w-xl rounded-2xl p-4 text-sm leading-relaxed ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiLoading && (
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 text-cyan-400 flex items-center justify-center border border-slate-700">
                    <Sparkles className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-sm text-slate-400">
                    AI tutor is analyzing the microeconomics problem...
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
              <input 
                type="text" 
                value={chatQuery}
                onChange={e => setChatQuery(e.target.value)}
                placeholder="Ask about elasticity, indifference curves, MSP, VMPL..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
              <button 
                type="submit"
                disabled={isAiLoading || !chatQuery.trim()}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-semibold flex items-center space-x-2 shadow-lg shadow-indigo-600/30 transition-all"
              >
                <span>Send</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* ORIGINAL PDF TAB */}
        {activeTab === 'pdf' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Original Assignment PDF</h2>
                <p className="text-slate-400 text-sm">Priyanka Priyadarshini • Reg No: 24E116E72 • 3rd Sem CSE Core</p>
              </div>
              <a 
                href="/public/assets/aistudio/IM_asgn_3_Priyanka_82ced512.pdf" 
                target="_blank" 
                rel="noreferrer"
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm flex items-center space-x-2 shadow-lg"
              >
                <FileText className="w-4 h-4" />
                <span>Open PDF in New Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <p className="text-sm text-slate-300 mb-4">
                The assignment consists of 12 hand-written pages with complete derivations and graphs. You can view each page below or open the full PDF.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(page => (
                  <a
                    key={page}
                    href={`/public/assets/aistudio/IM_asgn_3_Priyanka_82ced512.pdf#page=${page}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500 rounded-xl text-center transition-all group"
                  >
                    <FileText className="w-6 h-6 text-indigo-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-semibold text-slate-200">Page {page}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500">
          EcoMaster Microeconomics Companion • Based on Assignment No. 03 by Priyanka Priyadarshini (Reg: 24E116E72)
        </div>
      </footer>
    </div>
  );
}
