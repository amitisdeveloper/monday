import { useState } from 'react'
import { Save, Bell, Lock, Palette } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Tabs from '../components/Tabs'
import PageContainer from '../components/PageContainer'
import Avatar from '../components/Avatar'

export default function Settings() {
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
  })

  const tabs = [
    {
      id: 'account',
      label: 'Account',
      icon: <Lock className="w-4 h-4" />,
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <Bell className="w-4 h-4" />,
    },
    {
      id: 'appearance',
      label: 'Appearance',
      icon: <Palette className="w-4 h-4" />,
    },
  ]

  return (
    <PageContainer
      title="Settings"
      description="Manage your account and preferences"
    >
      <Tabs items={tabs}>
        {(activeTab) => (
          <div className="space-y-lg">
            {activeTab === 'account' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
                <Card>
                  <div className="text-center space-y-md">
                    <Avatar name="John Doe" size="xl" />
                    <div>
                      <h3 className="font-semibold text-neutral-900">John Doe</h3>
                      <p className="text-sm text-neutral-600">Admin</p>
                    </div>
                    <Button variant="secondary" size="md" fullWidth>
                      Change Avatar
                    </Button>
                  </div>
                </Card>

                <div className="lg:col-span-2 space-y-lg">
                  <Card
                    header={<h3 className="text-heading-4 text-neutral-900">Personal Info</h3>}
                  >
                    <div className="space-y-md">
                      <Input
                        label="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      <Input
                        label="Email Address"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                      <Input
                        label="Phone Number"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </Card>

                  <Card
                    header={<h3 className="text-heading-4 text-neutral-900">Security</h3>}
                  >
                    <div className="space-y-md">
                      <Button variant="secondary" size="md" fullWidth>
                        Change Password
                      </Button>
                      <Button variant="secondary" size="md" fullWidth>
                        Two-Factor Authentication
                      </Button>
                      <div className="pt-md border-t border-neutral-200">
                        <p className="text-sm text-neutral-700 mb-md">
                          Active Sessions: <span className="font-semibold">2</span>
                        </p>
                        <Button variant="danger" size="sm">
                          Sign Out All Devices
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="max-w-2xl space-y-lg">
                <Card
                  header={<h3 className="text-heading-4 text-neutral-900">Email Notifications</h3>}
                >
                  <div className="space-y-md">
                    {[
                      { label: 'Task Assignments', description: 'Get notified when a task is assigned to you' },
                      { label: 'Project Updates', description: 'Receive updates on project changes' },
                      { label: 'Team Mentions', description: 'Be notified when you are mentioned' },
                      { label: 'Weekly Digest', description: 'Get a weekly summary of activities' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-md border-b border-neutral-200 last:border-0">
                        <div>
                          <p className="font-medium text-neutral-900">{item.label}</p>
                          <p className="text-sm text-neutral-600">{item.description}</p>
                        </div>
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                      </div>
                    ))}
                  </div>
                </Card>

                <Card
                  header={<h3 className="text-heading-4 text-neutral-900">In-App Notifications</h3>}
                >
                  <div className="space-y-md">
                    {[
                      { label: 'Desktop Notifications', description: 'Show desktop notifications' },
                      { label: 'Sound Alerts', description: 'Play sound for important alerts' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between py-md border-b border-neutral-200 last:border-0">
                        <div>
                          <p className="font-medium text-neutral-900">{item.label}</p>
                          <p className="text-sm text-neutral-600">{item.description}</p>
                        </div>
                        <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="max-w-2xl space-y-lg">
                <Card
                  header={<h3 className="text-heading-4 text-neutral-900">Theme</h3>}
                >
                  <div className="grid grid-cols-3 gap-md">
                    {[
                      { name: 'Light', value: 'light' },
                      { name: 'Dark', value: 'dark' },
                      { name: 'Auto', value: 'auto' },
                    ].map((theme) => (
                      <label
                        key={theme.value}
                        className="flex items-center gap-md p-md border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50"
                      >
                        <input type="radio" name="theme" value={theme.value} defaultChecked={theme.value === 'light'} />
                        <span className="font-medium text-neutral-900">{theme.name}</span>
                      </label>
                    ))}
                  </div>
                </Card>

                <Card
                  header={<h3 className="text-heading-4 text-neutral-900">Color Scheme</h3>}
                >
                  <div className="grid grid-cols-5 gap-md">
                    {[
                      { name: 'Blue', color: 'bg-primary-500' },
                      { name: 'Green', color: 'bg-success-500' },
                      { name: 'Purple', color: 'bg-info-500' },
                      { name: 'Orange', color: 'bg-warning-500' },
                      { name: 'Red', color: 'bg-danger-500' },
                    ].map((scheme) => (
                      <label
                        key={scheme.name}
                        className="flex flex-col items-center gap-md cursor-pointer"
                      >
                        <input type="radio" name="color" value={scheme.name} defaultChecked={scheme.name === 'Blue'} className="sr-only" />
                        <div className={`w-12 h-12 rounded-lg border-2 border-neutral-300 hover:border-primary-500 ${scheme.color}`} />
                        <span className="text-xs font-medium text-neutral-700">{scheme.name}</span>
                      </label>
                    ))}
                  </div>
                </Card>
              </div>
            )}

            {(activeTab === 'account' || activeTab === 'notifications' || activeTab === 'appearance') && (
              <div className="flex justify-end">
                <Button size="lg" icon={<Save className="w-4 h-4" />}>
                  Save Changes
                </Button>
              </div>
            )}
          </div>
        )}
      </Tabs>
    </PageContainer>
  )
}
