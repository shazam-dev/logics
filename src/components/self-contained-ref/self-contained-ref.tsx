import React from "react";

function SelfContainedRef() {
  return (
    <div
      ref={(node) => {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              console.log("Element is in view");
            }
          });
        });
        if (node) {
          observer.observe(node);
        }

        // react 19 runs this cleanup function when the component unmounts
        return () => {
          if (node) {
            observer.disconnect(); // cleanup on unmount
          }
        };
      }}
    />
  );
}

// similarly, you can create other self-contained refs for different functionalities

export function SelfContainedRefExample2() {
  const callback = (entries: ResizeObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.contentRect) {
        console.log("Element size changed");
      }
    });
  };

  return (
    <div
      ref={(node) => {
        const observer = new ResizeObserver(callback);
        if (node) {
          observer.observe(node);
        }

        // react 19 runs this cleanup function when the component unmounts
        return () => {
          if (node) {
            observer.disconnect(); // cleanup on unmount
          }
        };
      }}
    />
  );
}

export default SelfContainedRef;
