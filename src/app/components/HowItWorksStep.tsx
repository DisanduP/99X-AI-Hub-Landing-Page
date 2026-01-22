interface HowItWorksStepProps {
  number: string;
  title: string;
  description: string;
}

export function HowItWorksStep({ number, title, description }: HowItWorksStepProps) {
  return (
    <div className="flex gap-6">
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-xl font-semibold text-primary-foreground">{number}</span>
        </div>
      </div>
      <div>
        <h4 className="mb-2">{title}</h4>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
