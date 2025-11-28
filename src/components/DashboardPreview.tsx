import { BarChart3, TrendingUp, Star, Users } from "lucide-react"

export const DashboardPreview = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Beautiful Dashboard
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Analytics at Your Fingertips
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get complete visibility into your review performance with our intuitive dashboard
          </p>
        </div>
        
        {/* Dashboard Mockup */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-700">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">Review Analytics</h3>
                <p className="text-gray-400">Last 30 days overview</p>
              </div>
              <div className="flex gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 backdrop-blur rounded-xl p-6 border border-blue-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-green-400 text-sm font-medium">+12%</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">4.8</div>
                <div className="text-sm text-gray-400">Average Rating</div>
              </div>
              
              <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 backdrop-blur rounded-xl p-6 border border-green-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-green-400 text-sm font-medium">+24%</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">147</div>
                <div className="text-sm text-gray-400">Total Reviews</div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 backdrop-blur rounded-xl p-6 border border-purple-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-green-400 text-sm font-medium">+18%</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">892</div>
                <div className="text-sm text-gray-400">Customers Reached</div>
              </div>
              
              <div className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 backdrop-blur rounded-xl p-6 border border-orange-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-green-400 text-sm font-medium">+31%</span>
                </div>
                <div className="text-3xl font-bold text-white mb-1">67%</div>
                <div className="text-sm text-gray-400">Conversion Rate</div>
              </div>
            </div>
            
            {/* Chart Area */}
            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-semibold text-white">Review Trends</h4>
                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-400">Positive</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-gray-400">Negative</span>
                  </div>
                </div>
              </div>
              
              {/* Simple Bar Chart Visualization */}
              <div className="flex items-end justify-between gap-2 h-40">
                {[65, 72, 58, 80, 75, 85, 90].map((height, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-gradient-to-t from-green-500 to-green-400 rounded-t-lg" 
                         style={{ height: `${height}%` }}></div>
                    <span className="text-xs text-gray-500">
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Features List */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Real-Time Analytics</h4>
            <p className="text-sm text-gray-600">Track performance as it happens</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Trend Analysis</h4>
            <p className="text-sm text-gray-600">Identify patterns and improvements</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Customer Insights</h4>
            <p className="text-sm text-gray-600">Understand your customers better</p>
          </div>
        </div>
      </div>
    </section>
  )
}
