import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { GraduationCap, TrendingUp, Award, Users, ChevronRight, BookOpen, Target, BarChart3 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import axios from 'axios';

interface StudentData {
  name: string;
  cgpa: string;
  internships: string;
  backlogs: string;
  specialization: string;
  gender: string;
  age: string;
  extracurricular: string;
}

const Index = () => {
  const [studentData, setStudentData] = useState<StudentData>({
    name: '',
    cgpa: '',
    internships: '',
    backlogs: '',
    specialization: '',
    gender: '',
    age: '',
    extracurricular: ''
  });

  const [prediction, setPrediction] = useState<{
    probability: number;
    category: string;
    suggestions: string[];
  } | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const getPlacementCategory = (probability: number): string => {
    if (probability >= 80) return 'Excellent';
    if (probability >= 60) return 'Good';
    if (probability >= 40) return 'Average';
    return 'Needs Improvement';
  };

  const getSuggestions = (data: StudentData, probability: number): string[] => {
    const suggestions = [];
    const cgpa = parseFloat(data.cgpa);
    const backlogs = parseInt(data.backlogs);
    const age = parseInt(data.age);

    if (cgpa < 6.0) suggestions.push('Focus on improving your CGPA through consistent study and seeking help from professors');
    if (backlogs > 0) suggestions.push('Clear all backlogs as soon as possible - they significantly impact placement chances');
    if (parseInt(data.internships) < 2) suggestions.push('Try to secure more internships to gain practical experience');
    if (age > 24) suggestions.push('Consider highlighting your maturity and work readiness as strengths');
    if (probability < 60) suggestions.push('Consider additional certifications in your field of specialization');

    return suggestions.length > 0 ? suggestions : ['Keep up the excellent work! You are well-prepared for placements.'];
  };

  const handleInputChange = (field: keyof StudentData, value: string) => {
    setStudentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentData.name || !studentData.cgpa || !studentData.backlogs || !studentData.specialization || !studentData.gender || !studentData.age) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to get an accurate prediction.",
        variant: "destructive"
      });
      return;
    }
    setIsLoading(true);
    
    // Simulate API call
    try{
      const probability = await axios.post('https://ppp-4.onrender.com/predict',studentData,
        {withCredentials:true}
      );
      const placement_percent = probability.data.placement_precent;
      const category = getPlacementCategory(placement_percent);
      const suggestions = getSuggestions(studentData, placement_percent);
      console.log("Placement percentage: ",placement_percent);

      setPrediction({ probability: placement_percent, category, suggestions });

      setIsLoading(false);
      toast({
              title: "Prediction Complete!",
              description: `Your placement probability has been calculated: ${placement_percent.toFixed(1)}%`
      });
    }catch(e){
      console.log("Request is not sent to the server: ",e);
    }
      
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-white/20 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                PPP
              </h1>
              <p className="text-sm text-gray-600">Placement_Percentage_Predictor</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Results/Welcome Panel - Now on the left */}
          <div className="lg:order-1 space-y-6">
            {prediction ? (
              <>
                {/* Prediction Result */}
                <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-lg">
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Placement Prediction
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
                        {prediction.probability.toFixed(1)}%
                      </div>
                      <Badge 
                        variant={prediction.category === 'Excellent' ? 'default' : 
                                prediction.category === 'Good' ? 'secondary' : 'outline'}
                        className="text-lg px-4 py-1"
                      >
                        {prediction.category}
                      </Badge>
                    </div>
                    <Progress value={prediction.probability} className="h-3" />
                    <p className="text-sm text-gray-600 text-center">
                      Based on your profile analysis
                    </p>
                  </CardContent>
                </Card>

                {/* Suggestions */}
                <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-gray-800">
                      <Target className="h-5 w-5 text-blue-600" />
                      Improvement Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <ul className="space-y-3">
                      {prediction.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                          <ChevronRight className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </>
            ) : (
              // Welcome Panel
              <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <GraduationCap className="h-5 w-5 text-blue-600" />
                    Welcome to PlacementPredictor
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <p className="text-gray-600">
                    Get an accurate prediction of your college placement probability based on:
                  </p>
                  <ul className="space-y-2">
                    {[
                      'Personal Information',
                      'Academic Performance',
                      'Internship Experience',
                      'Extracurricular Activities'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-xs text-gray-500">
                      Fill out the form to get personalized insights and improvement suggestions.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Input Form - Now on the right, taking 2 columns */}
          <div className="lg:col-span-2 lg:order-2 space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-white/20 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Student Information
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Fill in your academic and personal details for accurate prediction
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    Personal Details
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={studentData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="border-gray-200 focus:border-blue-500"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select onValueChange={(value) => handleInputChange('gender', value)}>
                          <SelectTrigger className="border-gray-200 focus:border-blue-500">
                            <SelectValue placeholder="Select your gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="age">Age *</Label>
                        <Input
                          id="age"
                          type="number"
                          min="18"
                          max="35"
                          placeholder="22"
                          value={studentData.age}
                          onChange={(e) => handleInputChange('age', e.target.value)}
                          className="border-gray-200 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Award className="h-5 w-5 text-blue-600" />
                    Academic Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cgpa">CGPA/Percentage *</Label>
                      <Input
                        id="cgpa"
                        type="number"
                        step="0.01"
                        min="0"
                        max="10"
                        placeholder="8.5"
                        value={studentData.cgpa}
                        onChange={(e) => handleInputChange('cgpa', e.target.value)}
                        className="border-gray-200 focus:border-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="backlogs">Number of Backlogs *</Label>
                      <Input
                        id="backlogs"
                        type="number"
                        min="0"
                        placeholder="0"
                        value={studentData.backlogs}
                        onChange={(e) => handleInputChange('backlogs', e.target.value)}
                        className="border-gray-200 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialization">Branch *</Label>
                    <Select onValueChange={(value) => handleInputChange('specialization', value)}>
                      <SelectTrigger className="border-gray-200 focus:border-blue-500">
                        <SelectValue placeholder="Select your specialization" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="computer-science">Computer Science & Engineering</SelectItem>
                        <SelectItem value="information-technology">Information Technology</SelectItem>
                        <SelectItem value="electronics">Electronics & Communication</SelectItem>
                        <SelectItem value="mechanical">Mechanical Engineering</SelectItem>
                        <SelectItem value="civil">Civil Engineering</SelectItem>
                        <SelectItem value="electrical">Electrical Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Experience */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    Experience
                  </h3>
                  <div className="space-y-2">
                    <Label htmlFor="internships">Number of Internships</Label>
                    <Input
                      id="internships"
                      type="number"
                      min="0"
                      placeholder="2"
                      value={studentData.internships}
                      onChange={(e) => handleInputChange('internships', e.target.value)}
                      className="border-gray-200 focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Extracurricular */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-600" />
                    Additional Information
                  </h3>
                  <div className="space-y-2">
                    <Label htmlFor="extracurricular">Extracurricular Activities (Scale 1-5)</Label>
                    <Select onValueChange={(value) => handleInputChange('extracurricular', value)}>
                      <SelectTrigger className="border-gray-200 focus:border-blue-500">
                        <SelectValue placeholder="Rate your involvement" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 - Minimal involvement</SelectItem>
                        <SelectItem value="2">2 - Some participation</SelectItem>
                        <SelectItem value="3">3 - Regular participation</SelectItem>
                        <SelectItem value="4">4 - Active participation</SelectItem>
                        <SelectItem value="5">5 - Leadership roles</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  onClick={handlePredict}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 text-lg font-semibold"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Analyzing Your Profile...
                    </>
                  ) : (
                    <>
                      <BarChart3 className="mr-2 h-5 w-5" />
                      Predict Placement 
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
