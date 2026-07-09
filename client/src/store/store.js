import { configureStore, createSlice } from "@reduxjs/toolkit";
import { sampleResume, analysisResult } from "../lib/data";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token") || "demo-token",
    user: JSON.parse(localStorage.getItem("user") || "null") || { name: "Demo Founder", email: "founder@resumeai.com", plan: "Pro" }
  },
  reducers: {
    login: (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
});

const resumeSlice = createSlice({
  name: "resume",
  initialState: { current: sampleResume, resumes: [sampleResume], history: ["Initial draft", "ATS rewrite", "JD optimized"], selectedTemplate: "modern" },
  reducers: {
    updateResume: (state, action) => { state.current = { ...state.current, ...action.payload }; },
    setTemplate: (state, action) => { state.selectedTemplate = action.payload; state.current.template = action.payload; },
    addSkill: (state, action) => { state.current.skills.push(action.payload); },
    duplicateExperience: (state, action) => { state.current.experience.splice(action.payload + 1, 0, { ...state.current.experience[action.payload] }); },
    deleteExperience: (state, action) => { state.current.experience.splice(action.payload, 1); }
  }
});

const analysisSlice = createSlice({
  name: "analysis",
  initialState: { result: analysisResult, match: 82, missingKeywords: ["Kubernetes", "Experimentation", "Cost optimization"] },
  reducers: {
    setAnalysis: (state, action) => { state.result = action.payload; },
    setMatch: (state, action) => { state.match = action.payload.match; state.missingKeywords = action.payload.missingKeywords; }
  }
});

export const { login, logout } = authSlice.actions;
export const { updateResume, setTemplate, addSkill, duplicateExperience, deleteExperience } = resumeSlice.actions;
export const { setAnalysis, setMatch } = analysisSlice.actions;

export const store = configureStore({
  reducer: { auth: authSlice.reducer, resume: resumeSlice.reducer, analysis: analysisSlice.reducer }
});
