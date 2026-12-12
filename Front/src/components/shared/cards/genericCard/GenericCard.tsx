import missingImg from '@assets/MissingImg.svg';
import ButtonBookmark from '@components/buttonBookmark/ButtonBookmark';
import {
   StyledCardLink,
   StyledImg,
   StyledFigcaption,
   StyledTitle,
   StyledParagraph,
   StyledFigure,
} from './GenericCardStyles';

export type GenericCardProps = {
   link?: string;
   idMedia: number;
   name: string;
   description: string;
   imgPath: string;
   isBookmarked?: boolean;
   className?: string;
   children?: React.ReactNode;
} & ({ buttonBookmarkVisible: true; mediaType: string } | { buttonBookmarkVisible?: false; mediaType?: string });

export default function GenericCard({
   children,
   idMedia,
   mediaType,
   link,
   name,
   description,
   imgPath,
   buttonBookmarkVisible,
   isBookmarked,
   className,
}: GenericCardProps) {
   return (
      <StyledFigure className={className}>
         <StyledCardLink to={link || ''}>
            <StyledImg src={imgPath || missingImg} isMissing={!imgPath} />
            {children}
            <StyledFigcaption>
               <StyledTitle>{name}</StyledTitle>
               <StyledParagraph>{description}</StyledParagraph>
            </StyledFigcaption>
         </StyledCardLink>
         {buttonBookmarkVisible == true && (
            <ButtonBookmark idMedia={idMedia} mediaType={mediaType} buttonCard={true} isBookmarked={isBookmarked} />
         )}
      </StyledFigure>
   );
}
