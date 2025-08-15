import Header from '../../components/Layout/Header';
import Bottom from '../../components/Layout/Bottom';
import Wrapper from '../../components/Layout/Wrapper';
import PlanHero from './PlanHero';
import PlanSteps from './PlanSteps';
import PlanSubscribe from './PlanSubscibe';
import OrderSend from './OrderSend';

function Plan() {
    return (
        <>
            <Header />

            <Wrapper>
                <PlanHero />
                <PlanSteps />
                <PlanSubscribe />
                <OrderSend />
            </Wrapper>

            <Bottom />
        </>
    )
}

export default Plan;