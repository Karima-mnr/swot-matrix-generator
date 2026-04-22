"use client";

import { useState, useCallback } from "react";
import { FileText, Zap, Download, RefreshCw, Sparkles, Building2, TrendingUp, Shield, AlertTriangle } from "lucide-react";
import { SWOTMatrix } from "@/components/SWOTMatrix";
import { analyzeSWOT } from "@/lib/swot-analysis";
import type { SWOTData } from "@/types/swot";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [swotData, setSwotData] = useState<SWOTData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = useCallback(async () => {
    if (!inputText.trim()) {
      setError("Please enter enterprise description text");
      return;
    }

    setIsLoading(true);
    setError("");
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    try {
      const result = analyzeSWOT(inputText);
      setSwotData(result);
    } catch (err) {
      setError("Analysis failed. Please try with more detailed enterprise description.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputText]);

  const handleReset = () => {
    setInputText("");
    setSwotData(null);
    setError("");
  };

  const handleExample = () => {
    setInputText(`Tesla Inc. is an American electric vehicle and clean energy company. 
    The company has strong brand recognition, innovative battery technology, and a global Supercharger network. 
    Tesla's direct-to-consumer sales model eliminates dealership markups. The company faces high production costs, 
    quality control issues with panel gaps, and dependency on Elon Musk's leadership. 
    Opportunities include expansion into electric semi-trucks, energy storage solutions, and autonomous driving software. 
    Threats include increasing competition from legacy automakers like Ford and GM, supply chain disruptions for lithium and chips, 
    and changing government EV tax credits.`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Analysis
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-800 to-slate-900 bg-clip-text text-transparent">
              SWOT Matrix Generator
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              Transform your enterprise description into a professional SWOT analysis.
              Identify Strengths, Weaknesses, Opportunities, and Threats instantly.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Input Section */}
        <div className="mb-10 transition-all duration-300">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-indigo-600" />
                  <h2 className="font-semibold text-slate-800">Enterprise Description</h2>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleExample}
                    className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors flex items-center gap-1"
                  >
                    <FileText className="w-4 h-4" />
                    Load Example
                  </button>
                  {swotData && (
                    <button
                      onClick={handleReset}
                      className="text-sm text-slate-500 hover:text-slate-700 font-medium transition-colors flex items-center gap-1"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
            <div className="p-6">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your enterprise description here. Include information about company strengths, weaknesses, market position, resources, challenges, opportunities in the market, and potential threats..."
                className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200 focus:outline-none transition-all resize-y text-slate-700 placeholder:text-slate-400"
                disabled={isLoading}
              />
              {error && (
                <p className="mt-3 text-sm text-red-600 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  {error}
                </p>
              )}
              <div className="mt-5 flex justify-center">
                <button
                  onClick={handleGenerate}
                  disabled={isLoading || !inputText.trim()}
                  className={`px-8 py-3 rounded-xl font-semibold text-white transition-all flex items-center gap-2 shadow-lg ${
                    isLoading || !inputText.trim()
                      ? "bg-slate-300 cursor-not-allowed shadow-none"
                      : "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 hover:shadow-indigo-200/50 active:scale-95"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5" />
                      Generate SWOT Matrix
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        {swotData && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-100 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-indigo-700" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">Strategic Analysis Report</h2>
                  <p className="text-sm text-slate-500">AI-generated SWOT matrix based on your enterprise description</p>
                </div>
              </div>
              <button
                onClick={() => {
                  const dataStr = JSON.stringify(swotData, null, 2);
                  const blob = new Blob([dataStr], { type: "application/json" });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `swot-analysis-${Date.now()}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors text-sm font-medium"
              >
                <Download className="w-4 h-4" />
                Export JSON
              </button>
            </div>
            <SWOTMatrix data={swotData} />
          </div>
        )}

        {/* Empty State */}
        {!swotData && !isLoading && (
          <div className="text-center py-16">
            <div className="inline-flex p-4 bg-indigo-50 rounded-full mb-4">
              <Sparkles className="w-8 h-8 text-indigo-500" />
            </div>
            <h3 className="text-lg font-medium text-slate-700">Ready to analyze</h3>
            <p className="text-slate-500 mt-1">Enter your enterprise description above and click generate</p>
          </div>
        )}
      </div>
    </main>
  );
}