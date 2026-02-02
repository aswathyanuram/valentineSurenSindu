import { Button } from "antd";
import styled from "styled-components";
import EscapeButton from "./EscapeButton";
import { useState } from "react";

export default function App() {
  const [isYesClicked, setIsYesClicked] = useState(false);
  const yesClicked = () => {
    setIsYesClicked(true);
  };
  return (
    <Container>
      {!isYesClicked && (
        <Container>
          <ImageContainer>
            <img
              src="https://i.pinimg.com/originals/58/55/e5/5855e5208db588ffbc90796de4ace98d.gif"
              alt="teddy"
              height="200px"
            />
          </ImageContainer>
          <Question>
            <p style={{ padding: ".5rem", margin: ".5rem" }}>
              Hello <span style={{ fontWeight: "600" }}>Suren!</span>
            </p>
            <p style={{ padding: ".5rem", margin: ".5rem" }}>
              Will you be my Valentine forever and ever?
            </p>
          </Question>
          <ButtonContainer>
            <Button
              color="green"
              variant="solid"
              onClick={yesClicked}
              style={{
                margin: "1rem",
                fontWeight: "600",
              }}
            >
              Yes
            </Button>
          </ButtonContainer>
          <ButtonContainer>
            <EscapeButton />
          </ButtonContainer>
        </Container>
      )}

      {isYesClicked && (
        <Container>
          <Answer>
            <p style={{ padding: ".5rem", margin: ".5rem" }}>
              Thanks <span style={{ fontWeight: "600" }}>Suren!</span>
            </p>
            <p>See you soon...</p>
            <span style={{ padding: ".5rem", margin: ".5rem" }}>-Sindu</span>
          </Answer>
        </Container>
      )}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  max-height: 100vh;
  min-height: 100vh;
  max-width: 100vw;
  min-width: 100vw;
  overflow: hidden;
`;

const Answer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const ImageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  width: 200px;
  margin: 1rem;
`;
const Question = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;
const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  margin: 0.5rem;
`;
