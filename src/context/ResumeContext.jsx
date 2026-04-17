import { createContext, useContext, useState } from 'react'

const ResumeContext = createContext()

const defaultData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    summary: '',
  },
  education: [
    { degree: '', institution: '', year: '', gpa: '', description: '' }
  ],
  skills: [],
  projects: [
    { name: '', description: '', technologies: '', link: '' }
  ],
  experience: [
    { role: '', company: '', duration: '', description: '' }
  ],
  certifications: [
    { name: '', issuer: '', year: '' }
  ],
  achievements: [
    { title: '', description: '' }
  ],
}

export function ResumeProvider({ children }) {
  const [resumeData, setResumeData] = useState(defaultData)
  const [selectedTemplate, setSelectedTemplate] = useState('modern')
  const [currentStep, setCurrentStep] = useState(0)

  const updateField = (section, field, value) => {
    setResumeData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }))
  }

  const updateArrayItem = (section, index, field, value) => {
    setResumeData(prev => {
      const arr = [...prev[section]]
      arr[index] = { ...arr[index], [field]: value }
      return { ...prev, [section]: arr }
    })
  }

  const addArrayItem = (section, template) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { ...template }]
    }))
  }

  const removeArrayItem = (section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }))
  }

  const updateSkills = (skills) => {
    setResumeData(prev => ({ ...prev, skills }))
  }

  return (
    <ResumeContext.Provider value={{
      resumeData,
      setResumeData,
      selectedTemplate,
      setSelectedTemplate,
      currentStep,
      setCurrentStep,
      updateField,
      updateArrayItem,
      addArrayItem,
      removeArrayItem,
      updateSkills,
    }}>
      {children}
    </ResumeContext.Provider>
  )
}

export const useResume = () => useContext(ResumeContext)
