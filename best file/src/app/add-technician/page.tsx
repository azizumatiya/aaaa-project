'use client'

import { useState } from 'react'
import { Wrench, Upload, X, ChevronLeft, Check, AlertCircle, User, Phone, MapPin, Clock, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import Navigation from '@/components/Navigation'
import Link from 'next/link'

const professions = [
  { value: 'electrician', label: 'Electrician' },
  { value: 'plumber', label: 'Plumber' },
  { value: 'ac-technician', label: 'AC Technician' },
  { value: 'carpenter', label: 'Carpenter' },
  { value: 'painter', label: 'Painter' },
  { value: 'mechanic', label: 'Mechanic' },
  { value: 'appliance-repair', label: 'Appliance Repair' },
  { value: 'cleaning-service', label: 'Cleaning Service' },
  { value: 'pest-control', label: 'Pest Control' }
]

const specialties = {
  electrician: ['Wiring', 'Panel Installation', 'Lighting', 'Generator Repair', 'Home Automation', 'Safety Inspection'],
  plumber: ['Pipe Repair', 'Installation', 'Drain Cleaning', 'Water Heater', 'Bathroom Fixtures'],
  'ac-technician': ['AC Installation', 'AC Repair', 'Gas Filling', 'Annual Maintenance', 'Duct Cleaning'],
  carpenter: ['Furniture Making', 'Wooden Flooring', 'Cabinet Making', 'Door Installation', 'Window Work'],
  painter: ['Interior Painting', 'Exterior Painting', 'Wall Texturing', 'Waterproofing'],
  mechanic: ['Car Repair', 'Bike Service', 'Diagnostics', 'Oil Change', 'Tire Service'],
  'appliance-repair': ['Washing Machine', 'Refrigerator', 'Microwave', 'AC Units', 'Television'],
  'cleaning-service': ['Home Cleaning', 'Office Cleaning', 'Deep Cleaning', 'Post Construction', 'Carpet Cleaning'],
  'pest-control': ['Termite Control', 'Cockroach Control', 'Rodent Control', 'Mosquito Control', 'Bed Bugs']
}

const serviceAreas = [
  'Andheri', 'Bandra', 'Worli', 'Powai', 'Goregaon', 'Dadar', 'Kurla', 'Churchgate', 'Colaba',
  'Malad', 'Borivali', 'Kalyan', 'Thane', 'Navi Mumbai', 'Vashi', 'Nerul', 'Panvel'
]

export default function AddTechnicianPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    name: '',
    profession: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    
    // Step 2: Professional Details
    experience: '',
    hourlyRate: '',
    emergency: false,
    specialties: [] as string[],
    serviceAreas: [] as string[],
    languages: [] as string[],
    
    // Step 3: Verification
    licenseNumber: '',
    certifications: [] as string[],
    governmentId: '',
    aadharNumber: '',
    
    // Step 4: Additional
    website: '',
    socialMedia: '',
    workingHours: {} as Record<string, string>,
    profileImage: null as File | null
  })

  const totalSteps = 4

  const handleInputChange = (field: string, value: string | boolean | string[] | Record<string, string> | File | null) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.name && formData.profession && formData.email && formData.phone && formData.location)
      case 2:
        return !!(formData.experience && formData.hourlyRate && formData.specialties.length > 0)
      case 3:
        return !!(formData.licenseNumber && formData.aadharNumber)
      case 4:
        return true // Additional info is optional
      default:
        return false
    }
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(Math.min(currentStep + 1, totalSteps))
    }
  }

  const handlePrevious = () => {
    setCurrentStep(Math.max(currentStep - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      setSubmitStatus('success')
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          profession: '',
          email: '',
          phone: '',
          location: '',
          bio: '',
          experience: '',
          hourlyRate: '',
          emergency: false,
          specialties: [],
          serviceAreas: [],
          languages: [],
          licenseNumber: '',
          certifications: [],
          governmentId: '',
          aadharNumber: '',
          website: '',
          socialMedia: '',
          workingHours: {},
          profileImage: null
        })
        setCurrentStep(1)
        setSubmitStatus('idle')
      }, 3000)
    } catch (error) {
      setSubmitStatus('error')
      setIsSubmitting(false)
    }
  }

  const handleSpecialtyChange = (specialty: string, checked: boolean) => {
    if (checked) {
      handleInputChange('specialties', [...formData.specialties, specialty])
    } else {
      handleInputChange('specialties', formData.specialties.filter(s => s !== specialty))
    }
  }

  const handleServiceAreaChange = (area: string, checked: boolean) => {
    if (checked) {
      handleInputChange('serviceAreas', [...formData.serviceAreas, area])
    } else {
      handleInputChange('serviceAreas', formData.serviceAreas.filter(a => a !== area))
    }
  }

  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      handleInputChange('languages', [...formData.languages, language])
    } else {
      handleInputChange('languages', formData.languages.filter(l => l !== language))
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="profession">Profession *</Label>
              <Select value={formData.profession} onValueChange={(value) => handleInputChange('profession', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your profession" />
                </SelectTrigger>
                <SelectContent>
                  {professions.map((profession) => (
                    <SelectItem key={profession.value} value={profession.value}>
                      {profession.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="location">Service Location *</Label>
              <Input
                id="location"
                placeholder="Your primary service area"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bio">Professional Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell us about your experience and expertise..."
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                rows={4}
              />
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="experience">Years of Experience *</Label>
              <Input
                id="experience"
                placeholder="e.g., 5"
                value={formData.experience}
                onChange={(e) => handleInputChange('experience', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="hourlyRate">Hourly Rate (₹) *</Label>
              <Input
                id="hourlyRate"
                placeholder="e.g., 500"
                value={formData.hourlyRate}
                onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
              />
            </div>
            <div>
              <Checkbox
                id="emergency"
                checked={formData.emergency}
                onCheckedChange={(checked) => handleInputChange('emergency', checked)}
              />
              <Label htmlFor="emergency" className="ml-2">
                Available for emergency services
              </Label>
            </div>
            {formData.profession && specialties[formData.profession as keyof typeof specialties] && (
              <div>
                <Label>Specialties *</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {specialties[formData.profession as keyof typeof specialties].map((specialty) => (
                    <div key={specialty} className="flex items-center space-x-2">
                      <Checkbox
                        id={specialty}
                        checked={formData.specialties.includes(specialty)}
                        onCheckedChange={(checked) => handleSpecialtyChange(specialty, checked as boolean)}
                      />
                      <label htmlFor={specialty} className="text-sm">
                        {specialty}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div>
              <Label>Service Areas *</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {serviceAreas.map((area) => (
                  <div key={area} className="flex items-center space-x-2">
                    <Checkbox
                      id={area}
                      checked={formData.serviceAreas.includes(area)}
                      onCheckedChange={(checked) => handleServiceAreaChange(area, checked as boolean)}
                    />
                    <label htmlFor={area} className="text-sm">
                      {area}
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label>Languages</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {['Hindi', 'English', 'Marathi', 'Gujarati', 'Tamil', 'Telugu'].map((language) => (
                  <div key={language} className="flex items-center space-x-2">
                    <Checkbox
                      id={language}
                      checked={formData.languages.includes(language)}
                      onCheckedChange={(checked) => handleLanguageChange(language, checked as boolean)}
                    />
                    <label htmlFor={language} className="text-sm">
                      {language}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="licenseNumber">License Number *</Label>
              <Input
                id="licenseNumber"
                placeholder="Your professional license number"
                value={formData.licenseNumber}
                onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="aadharNumber">Aadhar Number *</Label>
              <Input
                id="aadharNumber"
                placeholder="XXXX-XXXX-XXXX"
                value={formData.aadharNumber}
                onChange={(e) => handleInputChange('aadharNumber', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="governmentId">Government ID</Label>
              <Input
                id="governmentId"
                placeholder="Additional government ID (optional)"
                value={formData.governmentId}
                onChange={(e) => handleInputChange('governmentId', e.target.value)}
              />
            </div>
            <div>
              <Label>Certifications</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {['ISO Certified', 'Safety Training', 'First Aid Certified', 'Quality Control'].map((cert) => (
                  <div key={cert} className="flex items-center space-x-2">
                    <Checkbox
                      id={cert}
                      checked={formData.certifications.includes(cert)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          handleInputChange('certifications', [...formData.certifications, cert])
                        } else {
                          handleInputChange('certifications', formData.certifications.filter(c => c !== cert))
                        }
                      }}
                    />
                    <label htmlFor={cert} className="text-sm">
                      {cert}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                placeholder="https://yourwebsite.com"
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="socialMedia">Social Media</Label>
              <Input
                id="socialMedia"
                placeholder="Facebook, Instagram, LinkedIn profiles"
                value={formData.socialMedia}
                onChange={(e) => handleInputChange('socialMedia', e.target.value)}
              />
            </div>
            <div>
              <Label>Profile Photo</Label>
              <div className="mt-2">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Upload your profile photo</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleInputChange('profileImage', e.target.files?.[0] || null)}
                    className="hidden"
                    id="profile-image-upload"
                  />
                  <Button
                    onClick={() => document.getElementById('profile-image-upload')?.click()}
                    variant="outline"
                  >
                    Choose File
                  </Button>
                </div>
                {formData.profileImage && (
                  <div className="mt-4">
                    <img
                      src={URL.createObjectURL(formData.profileImage)}
                      alt="Profile preview"
                      className="w-32 h-32 object-cover rounded-lg mx-auto"
                    />
                  </div>
                )}
              </div>
            </div>
            <div>
              <Label>Working Hours</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                  <div key={day}>
                    <Label className="text-sm">{day}</Label>
                    <Input
                      placeholder="e.g., 9:00 AM - 6:00 PM"
                      value={formData.workingHours[day] || ''}
                      onChange={(e) => handleInputChange('workingHours', {
                        ...formData.workingHours,
                        [day]: e.target.value
                      })}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
          </div>
          <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {currentStep === 1 && 'Basic Information'}
                {currentStep === 2 && 'Professional Details'}
                {currentStep === 3 && 'Verification'}
                {currentStep === 4 && 'Additional Information'}
              </CardTitle>
              <Link href="/technicians/electricians" className="text-blue-600 hover:text-blue-700">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back to Technicians
              </Link>
            </div>
            <CardDescription>
              {currentStep === 1 && 'Tell us about yourself and your contact information'}
              {currentStep === 2 && 'Share your professional experience and expertise'}
              {currentStep === 3 && 'Verify your identity and qualifications'}
              {currentStep === 4 && 'Add additional information to complete your profile'}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            {renderStepContent()}
          </CardContent>
        </Card>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <Alert className="border-green-200 bg-green-50 mt-6">
            <AlertDescription className="text-green-800">
              <Check className="h-4 w-4 mr-2" />
              Your technician profile has been submitted successfully! We will review it and contact you within 24 hours.
            </AlertDescription>
          </Alert>
        )}

        {submitStatus === 'error' && (
          <Alert className="border-red-200 bg-red-50 mt-6">
            <AlertDescription className="text-red-800">
              <AlertCircle className="h-4 w-4 mr-2" />
              There was an error submitting your profile. Please try again.
            </AlertDescription>
          </Alert>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          {currentStep < totalSteps ? (
            <Button onClick={handleNext} disabled={!validateStep(currentStep)}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Profile'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}