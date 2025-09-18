import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import emailService from '../../../utils/emailService';

const EmailInvitationTab = () => {
  const [selectedTone, setSelectedTone] = useState('formal');
  const [selectedTemplate, setSelectedTemplate] = useState('corporate');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [eventDetails, setEventDetails] = useState({
    name: 'Annual Tech Conference 2025',
    date: '2025-03-15',
    time: '09:00',
    venue: 'Grand Convention Center, Mumbai',
    city: 'Mumbai'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);

  const toneOptions = [
    { value: 'formal', label: 'Formal' },
    { value: 'informal', label: 'Casual' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'professional', label: 'Professional' }
  ];

  const templateOptions = [
    { value: 'corporate-conference', label: 'Corporate Conference', defaultTone: 'formal' },
    { value: 'birthday-party', label: 'Birthday Party', defaultTone: 'friendly' },
    { value: 'wedding-celebration', label: 'Wedding Celebration', defaultTone: 'formal' },
    { value: 'product-launch', label: 'Product Launch', defaultTone: 'professional' },
    { value: 'networking-event', label: 'Networking Event', defaultTone: 'professional' },
    { value: 'academic-seminar', label: 'Academic Seminar', defaultTone: 'formal' },
    { value: 'charity-fundraiser', label: 'Charity Fundraiser', defaultTone: 'friendly' }
  ];

  const generateEmailContent = (tone, template, details) => {
    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-IN', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
      });
    };

    const formatTime = (timeStr) => {
      const [hours, minutes] = timeStr.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    };

    const templates = {
      'corporate-conference': {
        formal: {
          subject: `Invitation to ${details.name}`,
          content: `Dear Esteemed Professional,\n\nWe cordially invite you to attend ${details.name}, scheduled for ${formatDate(details.date)} at ${details.venue}.\n\nThis prestigious event will feature:\n• Keynote speeches from industry leaders\n• Interactive workshops and panel discussions\n• Networking opportunities with professionals\n• Exhibition of cutting-edge technologies\n\nEvent Details:\nDate: ${formatDate(details.date)}\nTime: ${formatTime(details.time)} onwards\nVenue: ${details.venue}\nDress Code: Business Formal\n\nPlease confirm your attendance by replying to this email.\n\nWe look forward to your esteemed presence at this remarkable event.\n\nWith warm regards,\n${senderName || 'Event Organizing Committee'}\nSmart Event Planner`
        },
        professional: {
          subject: `You're Invited: ${details.name}`,
          content: `Hello,\n\nWe're pleased to invite you to ${details.name} on ${formatDate(details.date)} at ${details.venue}.\n\nJoin us for:\n• Industry insights from expert speakers\n• Professional networking opportunities\n• Interactive workshops and sessions\n• Technology exhibitions and demos\n\nEvent Information:\n📅 ${formatDate(details.date)}\n🕘 ${formatTime(details.time)} onwards\n📍 ${details.venue}\n👔 Business attire recommended\n\nKindly RSVP by replying to this email.\n\nLooking forward to seeing you there!\n\nBest regards,\n${senderName || 'Event Team'}\nSmart Event Planner`
        }
      },
      'birthday-party': {
        friendly: {
          subject: `🎉 You're Invited to ${details.name}! 🎂`,
          content: `Hey there! 🎈\n\nYou're invited to celebrate ${details.name} with us! 🥳\n\nCome join the fun on ${formatDate(details.date)} at ${details.venue}. We're planning an amazing celebration filled with:\n\n🎵 Great music and dancing\n🍰 Delicious cake and treats\n🎮 Fun games and activities\n📸 Photo booth with props\n🎁 Surprise entertainment\n\nParty Details:\n📅 ${formatDate(details.date)}\n🕘 ${formatTime(details.time)} onwards\n📍 ${details.venue}\n👕 Casual and comfortable attire\n\nPlease let us know if you can make it by replying to this message!\n\nCan't wait to celebrate with you! 🎊\n\nWith love and excitement,\n${senderName || 'The Birthday Squad'} 💕`
        },
        informal: {
          subject: `Party Time! 🎉 ${details.name}`,
          content: `Hey! 🎈\n\nGuess what? It's party time! You're invited to ${details.name} and it's going to be EPIC! 🚀\n\nWhen: ${formatDate(details.date)}\nTime: ${formatTime(details.time)}\nWhere: ${details.venue}\n\nWhat to expect:\n🎵 Awesome music\n🍕 Great food\n🎮 Fun activities\n📱 Lots of selfies\n🎁 Cool surprises\n\nDress code: Whatever makes you happy! 😎\n\nJust reply and let me know you're coming!\n\nSee you there! 🎊\n\n${senderName || 'Your Party Host'} ✨`
        }
      },
      'wedding-celebration': {
        formal: {
          subject: `Wedding Invitation - ${details.name}`,
          content: `Dear Family and Friends,\n\nWith immense joy and gratitude, we cordially invite you to witness and bless the sacred union at ${details.name}.\n\nYour presence would add to our happiness as we begin this beautiful journey together.\n\nCeremony Details:\nDate: ${formatDate(details.date)}\nTime: ${formatTime(details.time)}\nVenue: ${details.venue}\nDress Code: Traditional Indian Attire\n\nThe celebration will include:\n• Sacred wedding ceremony\n• Traditional rituals and customs\n• Sumptuous feast\n• Cultural performances\n• Photography and videography\n\nKindly grace us with your presence and bless the couple.\n\nPlease confirm your attendance by replying to this invitation.\n\nWith warm regards and anticipation,\n${senderName || 'The Wedding Family'}\n\n"Two hearts, one soul, joined together in love's eternal goal"`
        }
      },
      'product-launch': {
        professional: {
          subject: `Exclusive Invitation: ${details.name}`,
          content: `Dear Industry Professional,\n\nWe are excited to invite you to the exclusive launch of our latest innovation at ${details.name}.\n\nJoin us for an evening of:\n• Product demonstration and showcase\n• Insights from our development team\n• Networking with industry leaders\n• Exclusive early access opportunities\n• Refreshments and networking session\n\nEvent Details:\nDate: ${formatDate(details.date)}\nTime: ${formatTime(details.time)}\nVenue: ${details.venue}\nDress Code: Business Casual\n\nThis is a limited-capacity event. Please confirm your attendance by replying to this email.\n\nWe look forward to sharing this milestone with you.\n\nBest regards,\n${senderName || 'Product Launch Team'}\nSmart Event Planner`
        }
      }
    };

    const templateData = templates[template];
    if (!templateData) return null;

    const toneData = templateData[tone] || templateData[Object.keys(templateData)[0]];
    return toneData;
  };

  const handleTemplateChange = (value) => {
    setSelectedTemplate(value);
    const template = templateOptions.find(t => t.value === value);
    if (template && template.defaultTone) {
      setSelectedTone(template.defaultTone);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation delay
    setTimeout(() => {
      const content = generateEmailContent(selectedTone, selectedTemplate, eventDetails);
      setGeneratedContent(content);
      setIsGenerating(false);
    }, 2000);
  };

  const handleSendEmail = async () => {
    if (!recipientEmail || !generatedContent) return;
    
    if (!emailService.validateEmail(recipientEmail)) {
      alert('Please enter a valid email address');
      return;
    }
    
    setIsSending(true);
    
    try {
      const sanitizedContent = emailService.sanitizeContent(generatedContent.content);
      
      await emailService.sendEmail({
        to: recipientEmail,
        subject: generatedContent.subject,
        content: sanitizedContent,
        senderName: senderName || 'Smart Event Planner'
      });
      
      alert(`Email sent successfully to: ${recipientEmail}`);
      
    } catch (error) {
      console.error('Email sending error:', error);
      alert(`Failed to send email: ${error.message}`);
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyContent = () => {
    if (generatedContent) {
      navigator.clipboard?.writeText(`Subject: ${generatedContent?.subject}\n\n${generatedContent?.content}`);
      alert('Email content copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Generation Controls */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Mail" size={20} className="mr-2 text-primary" />
          Email Invitation Generator
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Sender Name
            </label>
            <input
              type="text"
              placeholder="Your name or organization"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          
          <Select
            label="Email Tone"
            options={toneOptions}
            value={selectedTone}
            onChange={setSelectedTone}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <Select
            label="Event Template"
            options={templateOptions}
            value={selectedTemplate}
            onChange={handleTemplateChange}
          />
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Event Name
            </label>
            <input
              type="text"
              placeholder="Enter event name"
              value={eventDetails.name}
              onChange={(e) => setEventDetails(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            type="date"
            label="Event Date"
            value={eventDetails.date}
            onChange={(e) => setEventDetails(prev => ({ ...prev, date: e.target.value }))}
          />
          
          <Input
            type="time"
            label="Event Time"
            value={eventDetails.time}
            onChange={(e) => setEventDetails(prev => ({ ...prev, time: e.target.value }))}
          />
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Venue
            </label>
            <input
              type="text"
              placeholder="Event venue"
              value={eventDetails.venue}
              onChange={(e) => setEventDetails(prev => ({ ...prev, venue: e.target.value }))}
              className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <Button
          onClick={handleGenerate}
          loading={isGenerating}
          iconName="Sparkles"
          iconPosition="left"
          className="w-full md:w-auto"
        >
          {isGenerating ? 'Generating Email...' : 'Generate Invitation'}
        </Button>
      </div>
      {/* Generated Content */}
      {generatedContent && (
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Generated Email</h3>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyContent}
                iconName="Copy"
                iconPosition="left"
              >
                Copy
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerate}
                iconName="RefreshCw"
                iconPosition="left"
              >
                Regenerate
              </Button>
            </div>
          </div>

          {/* Email Preview */}
          <div className="bg-muted rounded-lg p-4 mb-4">
            <div className="border-b border-border pb-3 mb-3">
              <div className="text-sm text-muted-foreground mb-1">Subject:</div>
              <div className="font-medium text-foreground">{generatedContent?.subject}</div>
            </div>
            <div className="whitespace-pre-line text-sm text-foreground leading-relaxed">
              {generatedContent?.content}
            </div>
          </div>

          {/* Send Options */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="email"
                label="Recipient Email"
                placeholder="Enter recipient email address"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e?.target?.value)}
                required
              />
            </div>
            <div className="flex items-end">
              <Button
                onClick={handleSendEmail}
                disabled={!recipientEmail || !generatedContent || isSending}
                loading={isSending}
                iconName="Send"
                iconPosition="left"
              >
                {isSending ? 'Sending...' : 'Send Email'}
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Empty State */}
      {!generatedContent && !isGenerating && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="Mail" size={24} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No Email Generated Yet</h3>
          <p className="text-muted-foreground mb-4">
            Select your preferred tone and template, then click generate to create your invitation email.
          </p>
        </div>
      )}
    </div>
  );
};

export default EmailInvitationTab;