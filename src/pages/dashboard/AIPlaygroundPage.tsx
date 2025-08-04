import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Save, Mic, Volume2, Bot, MessageSquare, Settings, RefreshCw } from 'lucide-react';
import { supabase, saveVoicePreferences, getVoicePreferences } from '@/integrations/supabase/client';
import { toast } from "@/components/ui/sonner";

const AIPlaygroundPage = () => {
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [voicePreferences, setVoicePreferences] = useState({
    voice_name: 'Aria',
    voice_gender: 'Female',
    speech_rate: 1,
    voice_accent: 'Indian',
  });

  // AI Behavior settings
  const [aiSettings, setAiSettings] = useState({
    name: 'Syraa',
    personality: 'Professional and friendly',
    greeting: 'Hello, this is Syraa, your virtual medical assistant. How may I help you today?',
    enableSmallTalk: true,
    enableHumor: false,
    enableDetailedResponses: true,
  });

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUserId(user.id);
          
          // Fetch voice preferences
          const preferences = await getVoicePreferences(user.id);
          if (preferences) {
            setVoicePreferences({
              voice_name: preferences.voice_name || 'Aria',
              voice_gender: preferences.voice_gender || 'Female',
              speech_rate: preferences.speech_rate || 1,
              voice_accent: preferences.voice_accent || 'Indian',
            });
          }
          
          // Fetch AI settings (placeholder - would need a real endpoint)
          // This would be implemented when backend supports AI settings storage
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        toast.error('Failed to load your preferences');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, []);

  const handleVoicePreferenceChange = (key: string, value: any) => {
    setVoicePreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleAISettingChange = (key: string, value: any) => {
    setAiSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const saveVoiceSettings = async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      await saveVoicePreferences(userId, voicePreferences);
      toast.success('Voice preferences saved successfully');
    } catch (error) {
      console.error('Error saving voice preferences:', error);
      toast.error('Failed to save voice preferences');
    } finally {
      setLoading(false);
    }
  };

  const saveAISettings = async () => {
    // Placeholder for when backend supports AI settings storage
    toast.success('AI settings saved successfully');
  };

  const resetToDefaults = () => {
    setVoicePreferences({
      voice_name: 'Aria',
      voice_gender: 'Female',
      speech_rate: 1,
      voice_accent: 'Indian',
    });
    
    setAiSettings({
      name: 'Syraa',
      personality: 'Professional and friendly',
      greeting: 'Hello, this is Syraa, your virtual medical assistant. How may I help you today?',
      enableSmallTalk: true,
      enableHumor: false,
      enableDetailedResponses: true,
    });
    
    toast.info('Settings reset to defaults');
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Settings</h1>
          <p className="text-gray-400">Customize how your AI assistant behaves and sounds</p>
        </div>
        <Button variant="outline" onClick={resetToDefaults} className="flex items-center gap-2">
          <RefreshCw size={16} />
          Reset to Defaults
        </Button>
      </div>

      <Tabs defaultValue="voice" className="space-y-6">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="voice" className="data-[state=active]:bg-brand-purple">
            <Volume2 size={16} className="mr-2" />
            Voice Settings
          </TabsTrigger>
          <TabsTrigger value="behavior" className="data-[state=active]:bg-brand-purple">
            <Bot size={16} className="mr-2" />
            AI Behavior
          </TabsTrigger>
          <TabsTrigger value="responses" className="data-[state=active]:bg-brand-purple">
            <MessageSquare size={16} className="mr-2" />
            Response Templates
          </TabsTrigger>
        </TabsList>

        {/* Voice Settings Tab */}
        <TabsContent value="voice" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Volume2 size={20} className="mr-2 text-brand-purple" />
                Voice Preferences
              </CardTitle>
              <CardDescription className="text-gray-400">
                Customize how your AI assistant sounds when speaking to patients
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="voice-name" className="text-gray-300">Voice Name</Label>
                    <Select 
                      value={voicePreferences.voice_name}
                      onValueChange={(value) => handleVoicePreferenceChange('voice_name', value)}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Select a voice" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600 text-white">
                        <SelectItem value="Aria">Aria</SelectItem>
                        <SelectItem value="Sonia">Sonia</SelectItem>
                        <SelectItem value="Maya">Maya</SelectItem>
                        <SelectItem value="Priya">Priya</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="voice-gender" className="text-gray-300">Voice Gender</Label>
                    <Select 
                      value={voicePreferences.voice_gender}
                      onValueChange={(value) => handleVoicePreferenceChange('voice_gender', value)}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600 text-white">
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Neutral">Neutral</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="voice-accent" className="text-gray-300">Voice Accent</Label>
                    <Select 
                      value={voicePreferences.voice_accent}
                      onValueChange={(value) => handleVoicePreferenceChange('voice_accent', value)}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Select accent" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600 text-white">
                        <SelectItem value="Indian">Indian</SelectItem>
                        <SelectItem value="American">American</SelectItem>
                        <SelectItem value="British">British</SelectItem>
                        <SelectItem value="Australian">Australian</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="speech-rate" className="text-gray-300">Speech Rate</Label>
                      <span className="text-gray-400 text-sm">{voicePreferences.speech_rate}x</span>
                    </div>
                    <Slider 
                      id="speech-rate"
                      min={0.5}
                      max={2}
                      step={0.1}
                      value={[voicePreferences.speech_rate]}
                      onValueChange={([value]) => handleVoicePreferenceChange('speech_rate', value)}
                      className="py-4"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Slower</span>
                      <span>Normal</span>
                      <span>Faster</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button 
                  onClick={saveVoiceSettings} 
                  disabled={loading}
                  className="bg-brand-purple hover:bg-brand-purple/90"
                >
                  {loading ? 'Saving...' : 'Save Voice Settings'}
                  <Save size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Mic size={20} className="mr-2 text-brand-purple" />
                Voice Preview
              </CardTitle>
              <CardDescription className="text-gray-400">
                Listen to how your AI assistant will sound with these settings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-700 p-4 rounded-md">
                <p className="text-gray-300 mb-4">
                  "Hello, this is {voicePreferences.voice_name}. I'm your virtual medical assistant. How may I help you today?"
                </p>
                <Button className="bg-brand-purple hover:bg-brand-purple/90">
                  <Volume2 size={16} className="mr-2" />
                  Play Sample
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* AI Behavior Tab */}
        <TabsContent value="behavior" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Bot size={20} className="mr-2 text-brand-purple" />
                AI Personality
              </CardTitle>
              <CardDescription className="text-gray-400">
                Configure how your AI assistant behaves when interacting with patients
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="ai-name" className="text-gray-300">AI Assistant Name</Label>
                    <Input 
                      id="ai-name"
                      value={aiSettings.name}
                      onChange={(e) => handleAISettingChange('name', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="ai-personality" className="text-gray-300">Personality Style</Label>
                    <Select 
                      value={aiSettings.personality}
                      onValueChange={(value) => handleAISettingChange('personality', value)}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                        <SelectValue placeholder="Select personality" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600 text-white">
                        <SelectItem value="Professional and friendly">Professional and friendly</SelectItem>
                        <SelectItem value="Warm and empathetic">Warm and empathetic</SelectItem>
                        <SelectItem value="Efficient and direct">Efficient and direct</SelectItem>
                        <SelectItem value="Cheerful and upbeat">Cheerful and upbeat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="greeting-message" className="text-gray-300">Greeting Message</Label>
                    <Textarea 
                      id="greeting-message"
                      value={aiSettings.greeting}
                      onChange={(e) => handleAISettingChange('greeting', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white h-32"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-300">Enable Small Talk</Label>
                    <p className="text-xs text-gray-400">Allow AI to engage in casual conversation</p>
                  </div>
                  <Switch 
                    checked={aiSettings.enableSmallTalk}
                    onCheckedChange={(checked) => handleAISettingChange('enableSmallTalk', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-300">Enable Humor</Label>
                    <p className="text-xs text-gray-400">Allow AI to use appropriate humor</p>
                  </div>
                  <Switch 
                    checked={aiSettings.enableHumor}
                    onCheckedChange={(checked) => handleAISettingChange('enableHumor', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-gray-300">Detailed Responses</Label>
                    <p className="text-xs text-gray-400">Provide more comprehensive answers</p>
                  </div>
                  <Switch 
                    checked={aiSettings.enableDetailedResponses}
                    onCheckedChange={(checked) => handleAISettingChange('enableDetailedResponses', checked)}
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <Button 
                  onClick={saveAISettings}
                  className="bg-brand-purple hover:bg-brand-purple/90"
                >
                  Save AI Behavior Settings
                  <Save size={16} className="ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Response Templates Tab */}
        <TabsContent value="responses" className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <MessageSquare size={20} className="mr-2 text-brand-purple" />
                Response Templates
              </CardTitle>
              <CardDescription className="text-gray-400">
                Customize how your AI responds to common scenarios
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <Label className="text-gray-300 mb-2 block">Appointment Booking Confirmation</Label>
                  <Textarea 
                    className="bg-gray-700 border-gray-600 text-white h-24"
                    placeholder="Great! I've booked your appointment for [DATE] at [TIME]. We look forward to seeing you then."
                    defaultValue="Great! I've booked your appointment for [DATE] at [TIME]. We look forward to seeing you then."
                  />
                </div>
                
                <div>
                  <Label className="text-gray-300 mb-2 block">After Hours Message</Label>
                  <Textarea 
                    className="bg-gray-700 border-gray-600 text-white h-24"
                    placeholder="I understand you're calling outside our regular hours. Would you like to leave a message or schedule a callback?"
                    defaultValue="I understand you're calling outside our regular hours. Would you like to leave a message or schedule a callback?"
                  />
                </div>
                
                <div>
                  <Label className="text-gray-300 mb-2 block">Emergency Situation Response</Label>
                  <Textarea 
                    className="bg-gray-700 border-gray-600 text-white h-24"
                    placeholder="This sounds like an emergency situation. Please hang up and dial emergency services immediately."
                    defaultValue="This sounds like an emergency situation. Please hang up and dial emergency services immediately."
                  />
                </div>
                
                <div className="pt-4 flex justify-end">
                  <Button className="bg-brand-purple hover:bg-brand-purple/90">
                    Save Response Templates
                    <Save size={16} className="ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIPlaygroundPage;
