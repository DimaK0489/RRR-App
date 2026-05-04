import { useEffect, useRef, type ComponentType } from "react";

export const withRenderTracker = <T extends object>(
  WrappedComponent: ComponentType<T>,
) => {
  const TrackedComponent: React.FC<T> = (props) => {
    const renderCount = useRef<number>(0);

    renderCount.current += 1;

    useEffect(() => {
      const componentName =
        WrappedComponent.displayName || WrappedComponent.name || "Component";
      console.log(
        `Компонент \`${componentName}\` рендерился ${renderCount.current} раз`,
      );
    });

    return <WrappedComponent {...props} />;
  };

  return TrackedComponent;
};
