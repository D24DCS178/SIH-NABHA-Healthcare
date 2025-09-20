'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Brain, 
  AlertTriangle, 
  CheckCircle,
  Activity,
  Phone,
  Calendar
} from 'lucide-react';

export default function SymptomChecker() {
  const { t } = useTranslation();
  const [symptoms, setSymptoms] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const commonSymptoms = [
    'Headache', 'Fever', 'Cough', 'Sore throat', 'Body ache',
    'Nausea', 'Dizziness', 'Fatigue', 'Chest pain', 'Shortness of breath'
  ];

  const handleSymptomClick = (symptom: string) => {
    const currentSymptoms = symptoms.split(',').map(s => s.trim()).filter(Boolean);
    if (!currentSymptoms.includes(symptom)) {
      setSymptoms(prev => prev ? `${prev}, ${symptom}` : symptom);
    }
  };

  const analyzeSymptoms = async () => {
    if (!symptoms.trim()) return;
    
    setLoading(true);
    
    // Mock AI analysis - in production, this would call your AI service
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockAnalysis = {
      prediction: 'Possible viral upper respiratory infection',
      severity: 'medium',
      confidence: 78,
      recommendations: [
        'Get plenty of rest and stay hydrated',
        'Take over-the-counter pain relievers as needed',
        'Monitor symptoms for 2-3 days',
        'Consult a doctor if symptoms worsen or persist beyond a week'
      ],
      warningSigngs: [
        'High fever (>102°F)',
        'Severe breathing difficulties',
        'Chest pain or pressure',
        'Persistent vomiting'
      ],
      suggestedActions: [
        { action: 'Rest', priority: 'high' },
        { action: 'Hydration', priority: 'high' },
        { action: 'Monitor temperature', priority: 'medium' },
        { action: 'Consult doctor if symptoms persist', priority: 'low' }
      ]
    };
    
    setAnalysis(mockAnalysis);
    setLoading(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case 'low': return 'Low Risk';
      case 'medium': return 'Moderate Risk';
      case 'high': return 'High Risk - Seek immediate care';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-blue-500 text-white rounded-xl p-6">
        <h1 className="text-3xl font-bold mb-2">{t('symptomChecker')}</h1>
        <p className="text-green-100">AI-powered symptom analysis for preliminary health assessment</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="bg-white/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="w-5 h-5 text-blue-500" />
              <span>{t('enterSymptoms')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe your symptoms:
              </label>
              <Textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="E.g., I have a headache, fever, and body aches since yesterday..."
                className="min-h-[120px] bg-white/80"
              />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Common symptoms:</p>
              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map((symptom) => (
                  <Badge
                    key={symptom}
                    variant="outline"
                    className="cursor-pointer hover:bg-blue-50 hover:border-blue-300"
                    onClick={() => handleSymptomClick(symptom)}
                  >
                    {symptom}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              onClick={analyzeSymptoms}
              disabled={!symptoms.trim() || loading}
              className="w-full bg-gradient-to-r from-green-600 to-blue-500"
            >
              {loading ? (
                <>
                  <Activity className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  {t('checkSymptoms')}
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* AI Analysis Results */}
        {analysis && (
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="w-5 h-5 text-purple-500" />
                <span>{t('aiAnalysis')}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Prediction */}
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-purple-800">Preliminary Assessment</h3>
                  <Badge className={`text-white ${getSeverityColor(analysis.severity)}`}>
                    {getSeverityText(analysis.severity)}
                  </Badge>
                </div>
                <p className="text-purple-700 mb-2">{analysis.prediction}</p>
                <p className="text-sm text-purple-600">
                  Confidence: {analysis.confidence}%
                </p>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="font-semibold text-green-800 mb-3 flex items-center">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {t('recommendation')}
                </h3>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                      <span className="text-sm text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Warning Signs */}
              {analysis.warningSigngs.length > 0 && (
                <div>
                  <h3 className="font-semibold text-red-800 mb-3 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Seek immediate care if you experience:
                  </h3>
                  <ul className="space-y-2">
                    {analysis.warningSigngs.map((warning: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                        <span className="text-sm text-gray-700">{warning}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Calendar className="w-4 h-4 mr-2" />
                  {t('bookAppointment')}
                </Button>
                <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-50">
                  <Phone className="w-4 h-4 mr-2" />
                  {t('emergencyContact')}: +91 108
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Disclaimer */}
        {!analysis && (
          <Card className="bg-white/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                <span>Important Disclaimer</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-sm text-orange-800">
                  <strong>This is not a substitute for professional medical advice.</strong>
                </p>
                <p className="text-sm text-orange-700 mt-2">
                  The AI symptom checker is designed to provide preliminary information only. 
                  Always consult with a qualified healthcare professional for proper diagnosis and treatment.
                </p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">When to seek immediate care:</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>• Severe breathing difficulties</li>
                  <li>• Chest pain or pressure</li>
                  <li>• Loss of consciousness</li>
                  <li>• Severe bleeding</li>
                  <li>• Signs of stroke or heart attack</li>
                </ul>
              </div>

              <Button variant="outline" className="w-full border-red-500 text-red-600 hover:bg-red-50">
                <Phone className="w-4 h-4 mr-2" />
                Emergency: +91 108
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}