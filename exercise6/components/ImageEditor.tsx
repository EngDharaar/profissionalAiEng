"use client"
import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Paintbrush, Sparkles, Upload } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from './ui/tabs'

const ImageEditor = () => {
    const [activeTab, setActiveTab] = useState
    ('edit');
  
  return (

        <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              {activeTab === 'edit' ? 'Upload & Edit' : 'Generate Image'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs 
            value={activeTab} onValueChange={setActiveTab}
            className='grid w-full grid-cols-2'
            >
              <TabsList>
               <TabsTrigger value='edit' className='flex items-center gap-2'>
                <Paintbrush className='w-4 h-4'/>
                Edit Image </TabsTrigger>
               <TabsTrigger value='generate' className='flex items-center gap-2'>
                <Sparkles className='w-4 h-4'/>
                Generate Image </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
          </Card>
      </div>
      </div>
  )
}

export default ImageEditor