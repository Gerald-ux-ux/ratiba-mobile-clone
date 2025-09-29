import BackBtn from "@/components/common/back-btn";
import {
  GradientHeader,
  HeaderCenter,
  HeaderLeft,
  HeaderRow,
  HeaderTitle,
} from "@/components/GradientHeader";
import React from "react";

interface HeaderDetailsProps {
  title: string;
  onBack?: () => void;
}

export default function HeaderDetails({ title, onBack }: HeaderDetailsProps) {
  return (
    <GradientHeader>
      <HeaderRow className="flex my-4 items-center">
        <HeaderLeft>
          <BackBtn />
        </HeaderLeft>
        <HeaderCenter className="flex items-center justify-center mr-4">
          <HeaderTitle className="text-sm" fontWeight="medium">
            {title}
          </HeaderTitle>
        </HeaderCenter>
      </HeaderRow>
    </GradientHeader>
  );
}
