
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp } from "lucide-react";

interface ParticipantCounterProps {
  count: number;
}

const ParticipantCounter = ({ count }: ParticipantCounterProps) => {
  return (
    <div className="space-y-6">
      {/* Main Counter Card */}
      <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl font-bold text-white mb-2">
            Event Registration
          </CardTitle>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
        </CardHeader>
        
        <CardContent className="text-center">
          <div className="mb-6">
            <div className="text-5xl font-bold text-white mb-2 tabular-nums">
              {count}
            </div>
            <div className="text-white/80 font-medium">
              {count === 1 ? "Participant Registered" : "Participants Registered"}
            </div>
          </div>

          {/* Progress towards goal */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-white/70">
              <span>Progress to Goal</span>
              <span>{Math.min(count, 500)}/500</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${Math.min((count / 500) * 100, 100)}%` }}
              ></div>
            </div>
            {count >= 500 && (
              <div className="text-green-400 text-sm font-medium">
                🎉 Goal Reached!
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Statistics Card */}
      <Card className="bg-white/10 backdrop-blur-lg border-white/20 shadow-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            Live Stats
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-white/80">Today's Registrations</span>
            <span className="text-white font-semibold">{count}</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-white/80">Completion Rate</span>
            <span className="text-green-400 font-semibold">
              {count > 0 ? "100%" : "0%"}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-white/80">Spots Remaining</span>
            <span className="text-white font-semibold">
              {Math.max(500 - count, 0)}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Quick Info */}
      <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 border border-white/20">
        <h3 className="text-white font-semibold mb-2">Event Capacity</h3>
        <p className="text-white/70 text-sm">
          Limited to 500 participants. Early bird pricing available for first 100 registrations.
        </p>
      </div>
    </div>
  );
};

export default ParticipantCounter;
