import { useState } from 'react';
import { InfixConverter } from '@/lib/InfixConverter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Zap, RotateCcw, Copy, Check } from 'lucide-react';

const InfixPostfixConverter = () => {
  const [infixExpression, setInfixExpression] = useState('');
  const [postfixResult, setPostfixResult] = useState('');
  const [error, setError] = useState('');
  const [isConverting, setIsConverting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    if (!infixExpression.trim()) {
      setError('Please enter an infix expression');
      setPostfixResult('');
      return;
    }

    setIsConverting(true);
    setError('');

    // Simulate processing time for visual feedback
    setTimeout(() => {
      try {
        const result = InfixConverter.infixToPostfix(infixExpression);
        if (!result) {
          setError('Invalid expression');
          setPostfixResult('');
        } else {
          setPostfixResult(result);
          setError('');
        }
      } catch (err) {
        setError('Error converting expression');
        setPostfixResult('');
      }
      setIsConverting(false);
    }, 300);
  };

  const handleReset = () => {
    setInfixExpression('');
    setPostfixResult('');
    setError('');
    setCopied(false);
  };

  const handleCopy = async () => {
    if (postfixResult) {
      await navigator.clipboard.writeText(postfixResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleConvert();
    }
  };

  const exampleExpressions = [
    { infix: 'a+b*c', label: 'Simple' },
    { infix: '(a+b)*c', label: 'Parentheses' },
    { infix: 'a+b*c-d/e', label: 'Complex' },
    { infix: 'a^b^c', label: 'Power' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      {/* Main Card */}
      <div className="glass-card p-8 md:p-10">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 mb-6 glow-effect">
            <Zap className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="gradient-text">Infix</span>
            <span className="text-muted-foreground mx-3">→</span>
            <span className="gradient-text">Postfix</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Convert mathematical expressions instantly
          </p>
        </div>

        {/* Input Section */}
        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              Infix Expression
            </label>
            <Input
              type="text"
              value={infixExpression}
              onChange={(e) => setInfixExpression(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., (a+b)*c-d/e"
              className="text-lg"
            />
          </div>

          {/* Example Pills */}
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground py-1">Try:</span>
            {exampleExpressions.map((example) => (
              <button
                key={example.infix}
                onClick={() => setInfixExpression(example.infix)}
                className="px-3 py-1 text-xs font-mono rounded-full bg-secondary/50 text-secondary-foreground hover:bg-secondary transition-colors"
              >
                {example.infix}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="gradient"
              size="lg"
              onClick={handleConvert}
              disabled={isConverting}
              className="flex-1"
            >
              {isConverting ? (
                <span className="animate-pulse">Converting...</span>
              ) : (
                <>
                  Convert
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleReset}
              className="px-4"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>

          {/* Error Display */}
          {error && (
            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-center animate-scale-in">
              {error}
            </div>
          )}

          {/* Result Display */}
          {postfixResult && (
            <div className="space-y-3 animate-scale-in">
              <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Postfix Result
              </label>
              <div className="relative group">
                <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/30">
                  <code className="text-2xl md:text-3xl font-mono font-semibold text-foreground tracking-wider">
                    {postfixResult}
                  </code>
                </div>
                <button
                  onClick={handleCopy}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-secondary"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info Card */}
      <div className="mt-6 p-6 glass-card">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
          Operator Rules
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <p className="font-medium text-foreground">Precedence</p>
            <div className="space-y-1 font-mono text-muted-foreground">
              <p><span className="text-primary">+ -</span> → Highest (3)</p>
              <p><span className="text-primary">* /</span> → Medium (2)</p>
              <p><span className="text-primary">^</span> → Lowest (1)</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-foreground">Associativity</p>
            <div className="space-y-1 font-mono text-muted-foreground">
              <p><span className="text-accent">^</span> → Left-to-Right</p>
              <p><span className="text-accent">+ - * /</span> → Right-to-Left</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfixPostfixConverter;
